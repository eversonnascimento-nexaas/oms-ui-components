# Desenvolvimento Local vs NPM Publicado

## Entendendo a diferença

### Durante o Desenvolvimento Local (Playground)

Quando você está desenvolvendo a biblioteca localmente e testando no playground:

```tsx
// playground/src/main.tsx
import '../../dist/index.css'  // Caminho relativo ao arquivo dist
import { Button } from 'oms-ui-components'
```

**Por quê?** O playground usa `"oms-ui-components": "file:.."` no `package.json`, que faz um link local. O Vite não consegue resolver automaticamente o export `./styles.css` definido no package.json da biblioteca quando usando `file:`.

### Depois de Publicar no NPM

Quando outros projetos instalarem via npm:

```bash
npm install oms-ui-components
```

Eles usarão:

```tsx
// Qualquer projeto que instalou via npm
import 'oms-ui-components/styles.css'  // Export definido no package.json
import { Button } from 'oms-ui-components'
```

**Por quê?** Quando instalado do npm, o Node/Vite consegue resolver corretamente os exports definidos no `package.json`:

```json
{
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./styles.css": "./dist/index.css"  // ⬅️ Este export funciona
  }
}
```

## Workflow de Desenvolvimento

### 1. Desenvolver componentes

```bash
cd /home/everson-nascimento/Downloads/job_nexaas/oms-ui-components
npm run dev  # Watch mode - recompila quando você edita
```

### 2. Testar no playground

```bash
cd playground
npm run dev  # Inicia o Vite dev server
```

O playground usa `import '../../dist/index.css'` porque está em modo de desenvolvimento local.

### 3. Build para publicação

```bash
npm run build  # Gera dist/index.js, dist/index.cjs, dist/index.css
```

### 4. Publicar no npm

```bash
npm publish
```

### 5. Outros projetos usam

```tsx
import 'oms-ui-components/styles.css'  // Funciona perfeitamente
import { Button } from 'oms-ui-components'
```

## Solução Alternativa: Usar Alias no Vite (Opcional)

Se você preferir usar `import 'oms-ui-components/styles.css'` mesmo no playground, configure o `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'oms-ui-components/styles.css': path.resolve(__dirname, '../dist/index.css'),
      'oms-ui-components': path.resolve(__dirname, '../dist/index.js'),
    },
  },
})
```

Mas isso adiciona complexidade desnecessária para o desenvolvimento local.

## Recomendação

✅ **Use caminhos relativos no playground** (`../../dist/index.css`)
✅ **Documente no README que usuários devem usar** (`oms-ui-components/styles.css`)
✅ **Mantenha simples** - a configuração atual funciona perfeitamente

## Resumo

| Ambiente | Import CSS | Import Componente |
|----------|------------|-------------------|
| **Playground (local)** | `import '../../dist/index.css'` | `import { Button } from 'oms-ui-components'` |
| **Projeto via npm** | `import 'oms-ui-components/styles.css'` | `import { Button } from 'oms-ui-components'` |

A diferença só afeta o desenvolvimento local. Usuários finais sempre usarão a sintaxe limpa com `oms-ui-components/styles.css`.
