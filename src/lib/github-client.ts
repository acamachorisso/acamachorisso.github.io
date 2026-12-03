// Lo que comparten las herramientas que guardan cambios en la web desde el navegador (/subir/ y /ordenar/):
// la clave de GitHub de Agustín (queda en su navegador, nunca en el repo), los pedidos a la API, los commits y
// los mensajes de error. La página pone <GitHubKey /> y le pasa a gitHub() el elemento con data-api, data-repo
// y data-branch (las pruebas los cambian por un GitHub simulado y una rama de prueba).

/** Dónde queda guardada la clave. El nombre es de /subir/, la primera herramienta: así una clave guardada sirve para las dos. */
const KEY = 'subir-videos-clave';

export class GitHubError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Un cambio de un commit: un archivo nuevo o movido (sha), uno de texto (content) o uno borrado (sha: null). */
export type TreeEntry = { path: string; mode: '100644'; type: 'blob'; sha?: string | null; content?: string };

export function gitHub(root: HTMLElement) {
  const repo = root.dataset.repo!;
  const api = root.dataset.api!;
  const branch = () => root.dataset.branch || 'main';
  let token = localStorage.getItem(KEY) ?? '';

  const headers = (): Record<string, string> => ({
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  });

  /** Un pedido a la API: las rutas que empiezan con /user son de la cuenta y las demás, del repo de la web. */
  async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
    let res: Response;
    try {
      res = await fetch(path.startsWith('/user') ? `${api}${path}` : `${api}/repos/${repo}${path}`, {
        method,
        cache: 'no-store',
        headers: body ? { ...headers(), 'Content-Type': 'application/json' } : headers(),
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new GitHubError(0, '');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new GitHubError(res.status, data.message ?? '');
    return data as T;
  }

  type Item = { name: string; path: string; size: number; type: string };

  /** Los archivos de una carpeta del repo (vacía si no existe). */
  async function listFolder(dir: string): Promise<Item[]> {
    try {
      const items = await request<Item[]>(`/contents/${dir}?ref=${encodeURIComponent(branch())}`);
      return items.filter((item) => item.type === 'file');
    } catch (e) {
      if (e instanceof GitHubError && e.status === 404) return [];
      throw e;
    }
  }

  /** Reintenta lo que falla por la conexión o por GitHub (no lo que falla por la clave o el archivo). */
  async function retry<T>(fn: () => Promise<T>): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      try {
        return await fn();
      } catch (e) {
        const temporary = e instanceof GitHubError && (e.status === 0 || e.status >= 500);
        if (!temporary || attempt === 3) throw e;
        await new Promise((resolve) => setTimeout(resolve, 3000 * attempt));
      }
    }
  }

  /**
   * Guarda cambios en la web con un solo commit. `changes` los arma sobre el último commit (recibe el árbol de
   * archivos de ese commit); si Agustín guardó algo en el editor justo en ese momento, se vuelve a llamar encima.
   * Si `changes` no devuelve nada, no hay commit.
   */
  async function commit(message: string, changes: (tree: string) => Promise<TreeEntry[]>): Promise<boolean> {
    for (let attempt = 0; attempt < 5; attempt++) {
      const head = (await request<{ object: { sha: string } }>(`/git/ref/heads/${branch()}`)).object.sha;
      const base = await request<{ tree: { sha: string } }>(`/git/commits/${head}`);
      const tree = await changes(base.tree.sha);
      if (tree.length === 0) return false;
      const newTree = await request<{ sha: string }>('/git/trees', 'POST', { base_tree: base.tree.sha, tree });
      const created = await request<{ sha: string }>('/git/commits', 'POST', { message, tree: newTree.sha, parents: [head] });
      try {
        await request(`/git/refs/heads/${branch()}`, 'PATCH', { sha: created.sha });
        return true;
      } catch (e) {
        if (!(e instanceof GitHubError && e.status === 422)) throw e;
      }
    }
    throw new Error('Se estaban guardando otros cambios en la web al mismo tiempo. Probá de nuevo.');
  }

  /** Qué decirle a Agustín cuando algo falla, y si hay que volver a pedir la clave. */
  function explain(e: unknown): { text: string; askKey?: boolean } {
    if (!(e instanceof GitHubError)) return { text: e instanceof Error ? e.message : String(e) };
    if (e.status === 0) return { text: 'Se cortó la conexión. Revisá internet y probá de nuevo.' };
    if (e.status === 401) return { text: 'La clave no funciona: venció o está mal copiada. Creá una nueva.', askKey: true };
    if (e.status === 403 && /rate limit/i.test(e.message)) return { text: 'GitHub pide esperar un rato. Probá de nuevo en unos minutos.' };
    if (e.status === 403 || e.status === 404) {
      return {
        text: `La clave no tiene permiso para guardar archivos en la web. Creala de nuevo con el link, eligiendo el proyecto ${repo.split('/')[1]}.`,
        askKey: true,
      };
    }
    return { text: `GitHub respondió con un error (${e.status}${e.message ? `: ${e.message}` : ''}). Probá de nuevo; si sigue, avisale a Juani.` };
  }

  return {
    repo,
    api,
    branch,
    headers,
    request,
    listFolder,
    retry,
    commit,
    explain,
    get token() {
      return token;
    },
    /** Muestra el paso de la clave (de <GitHubKey />) o la herramienta, según si hay una clave que funcione. */
    keyScreen(main: HTMLElement, onReady: (login?: string) => void) {
      const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
      const checking = $('[data-checking]');
      const setup = $('[data-setup]');
      const form = $<HTMLFormElement>('[data-key-form]');
      const input = $<HTMLInputElement>('[data-key-input]');
      const error = $('[data-key-error]');
      const who = $('[data-who]');

      function showSetup(message?: string) {
        main.hidden = true;
        setup.hidden = false;
        error.hidden = !message;
        error.textContent = message ?? '';
      }
      function showMain(login?: string) {
        setup.hidden = true;
        main.hidden = false;
        who.textContent = login ? `Clave de ${login} guardada en este navegador.` : 'Clave guardada en este navegador.';
        onReady(login);
      }
      const checkKey = async () => (await request<{ login: string }>('/user')).login;

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const value = input.value.trim();
        if (!/^(github_pat_|ghp_|gho_)\w+$/.test(value)) {
          showSetup('Eso no parece una clave de GitHub: empieza con github_pat_. Copiala de nuevo.');
          return;
        }
        token = value;
        try {
          const login = await checkKey();
          localStorage.setItem(KEY, token);
          input.value = '';
          showMain(login);
        } catch (err) {
          token = localStorage.getItem(KEY) ?? '';
          showSetup(explain(err).text);
        }
      });

      $('[data-forget]').addEventListener('click', () => {
        localStorage.removeItem(KEY);
        token = '';
        showSetup();
      });

      if (!token) {
        showSetup();
      } else {
        checking.hidden = false;
        checkKey()
          .then(showMain)
          .catch((e) => {
            const { text, askKey } = explain(e);
            if (askKey) showSetup(text);
            else showMain(); // Sin conexión: se muestra igual y avisa al guardar.
          })
          .finally(() => (checking.hidden = true));
      }
      return { showSetup };
    },
  };
}
