// @contexto INDICE.md · agents/skills/README.md
// demo-compartida.test.ts — guardián de la demo de la LIB (plugin del kit): tiene que estar armada con
// los componentes COMPARTIDOS de iswc-base (el shell `<iswc-doc-demo>` y la galería del kit), y su
// catálogo tiene que cubrir TODOS los componentes que la LIB publica, cada uno con su playground
// (definición `iswc-preview/v1`).
//
//   W-DEMO-01  la demo se monta con el armazón compartido del kit (nada de galería propia)
//   W-DEMO-02  el catálogo de la demo es [{ tag, file }]: vacío SOLO si la LIB no publica componentes
//   W-DEMO-03  todo componente registrado de la LIB está en el catálogo
//   W-DEMO-04  cada entrada apunta a una definición iswc-preview/v1 con su bloque demo
//
// Una LIB recién creada (protocolo 17, paso 1) todavía no publica componentes: su catálogo está vacío y
// eso es lo correcto (no hay nada que catálogo). En cuanto la LIB registre un tag —lo hace
// `migrar-a-plugin` al mover un dominio del núcleo— el catálogo tiene que estar lleno y cubrirlo: el
// catálogo vacío deja de ser admisible y el guardián vuelve a ser estricto.
//
// La misma comprobación, en línea de comandos: `deno run -A src/vendor/iswc-base/tools/demo-compartida.ts`.
import { definirPruebas } from '../../src/vendor/iswc-base/tools/pruebas.ts';
import { verificarDemoCompartida } from '../../src/vendor/iswc-base/tools/demo-compartida.ts';
import { APP_TAGS, VIEW_TAGS } from '../../src/js/kit-tags.ts';

const RAIZ = Deno.cwd();

/** Componentes que publica la LIB (transversales + los de sus vistas). */
const publicados = (): string[] => [...APP_TAGS, ...Object.values(VIEW_TAGS).flat()];

export default definirPruebas([
  {
    nombre: 'demo W-DEMO-01..04 la demo usa el armazón del kit y su catálogo está completo',
    categoria: 'what',
    async correr({ expect }) {
      const r = await verificarDemoCompartida({ raiz: RAIZ });
      for (const aviso of r.avisos) console.warn(`[demo] ${aviso}`);
      // Sin componentes publicados, el catálogo vacío es el estado correcto: solo se descarta esa falla.
      const sinComponentes = publicados().length === 0;
      const fallas = r.fallas.filter((f) =>
        !(sinComponentes && f.startsWith('W-DEMO-02:') && f.includes('está vacío'))
      );
      expect(
        'la demo está armada como la del kit y su catálogo cubre sus componentes',
        fallas.length === 0,
        fallas.join(' | '),
      );
    },
  },
]);
