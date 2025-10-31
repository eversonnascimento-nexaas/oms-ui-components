# Guia de Publicação no NPM

## Pré-requisitos

1. Conta no npm: https://www.npmjs.com/signup
2. npm CLI instalado
3. Login feito no npm CLI

## Passo a Passo

### 1. Login no npm

```bash
npm login
```

Você será solicitado a inserir:
- Username
- Password
- Email

### 2. Verificar se o nome está disponível

```bash
npm search oms-ui-components
```

Se o nome já existir, você precisará alterar o nome no `package.json`.

### 3. Build da biblioteca

```bash
npm run build
```

Isso irá:
- Compilar o TypeScript
- Gerar os arquivos de definição de tipos
- Processar o CSS com Tailwind

### 4. Testar localmente (opcional mas recomendado)

Você pode testar a biblioteca localmente antes de publicar:

```bash
# Na pasta da biblioteca
npm pack
```

Isso criará um arquivo `.tgz`. Depois, em outro projeto:

```bash
npm install /caminho/para/oms-ui-components-1.0.0.tgz
```

### 5. Publicar

```bash
npm publish
```

**Para pacotes com escopo (@seu-org/oms-ui-components):**

```bash
npm publish --access public
```

### 6. Verificar publicação

Acesse: https://www.npmjs.com/package/oms-ui-components

## Atualizações Futuras

### Atualizar versão

Siga o versionamento semântico (semver):

- **Patch** (1.0.0 → 1.0.1): Correções de bugs
  ```bash
  npm version patch
  ```

- **Minor** (1.0.0 → 1.1.0): Novos recursos retrocompatíveis
  ```bash
  npm version minor
  ```

- **Major** (1.0.0 → 2.0.0): Mudanças que quebram compatibilidade
  ```bash
  npm version major
  ```

Depois de atualizar a versão:

```bash
npm publish
```

## Exemplo de Uso em Outros Projetos

Após publicar, outros desenvolvedores podem usar assim:

### Instalação

```bash
npm install oms-ui-components
```

### Uso no código

```tsx
// No arquivo principal (main.tsx ou index.tsx)
import 'oms-ui-components/styles.css'

// Em qualquer componente
import { Button } from 'oms-ui-components'

function App() {
  return (
    <Button 
      variant="primary" 
      label="Clique aqui"
      onClick={() => alert('Funcionou!')}
    />
  )
}
```

## Arquivos Incluídos na Publicação

O campo `"files": ["dist"]` no `package.json` garante que apenas a pasta `dist` será publicada, contendo:

- `dist/index.js` - Módulo ES
- `dist/index.cjs` - CommonJS
- `dist/index.d.ts` - TypeScript definitions
- `dist/index.css` - Estilos Tailwind compilados
- Source maps

## Troubleshooting

### Erro: Você precisa estar logado

```bash
npm login
```

### Erro: Nome do pacote já existe

Altere o nome no `package.json` para algo único, como:
```json
{
  "name": "@seu-usuario/oms-ui-components"
}
```

### Erro: Permissão negada

Para pacotes com escopo, use:
```bash
npm publish --access public
```

## Dicas

1. Sempre teste localmente antes de publicar
2. Mantenha o README.md atualizado
3. Use versionamento semântico
4. Documente mudanças em um CHANGELOG.md
5. Considere usar CI/CD para automatizar a publicação
