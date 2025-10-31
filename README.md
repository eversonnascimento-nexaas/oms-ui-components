# OMS UI Components

Uma biblioteca de componentes React com Tailwind CSS.

## Instalação

```bash
npm install oms-ui-components
```

## Uso

### Importar o CSS

Primeiro, importe o CSS da biblioteca no arquivo principal do seu projeto (`main.tsx`, `index.tsx`, ou `App.tsx`):

```tsx
import 'oms-ui-components/styles.css'
```

> **Nota para desenvolvimento local:** Se você estiver trabalhando na biblioteca (no playground), use o caminho relativo: `import '../../dist/index.css'`

### Usar os componentes

```tsx
import { Button } from 'oms-ui-components'

function App() {
  return (
    <div>
      <Button 
        variant="primary" 
        size="md" 
        label="Click me" 
        onClick={() => console.log('Clicked!')}
      />
    </div>
  )
}
```

## Componentes Disponíveis

### Button

Um componente de botão versátil com múltiplas variantes e tamanhos.

#### Props

- `label` (string, required): Texto do botão
- `variant` (string, optional): Variante visual do botão
  - `primary`
  - `secondary`
  - `tertiary`
  - `ghost`
  - `danger`
  - `success`
- `size` (string, optional): Tamanho do botão
  - `xxs`
  - `xs`
  - `sm`
  - `md`
  - `lg`
- `icon` (JSX.Element, optional): Ícone a ser exibido no botão
- `loading` (boolean, optional): Estado de carregamento
- `loadingIcon` (JSX.Element, optional): Ícone customizado para o estado de carregamento
- `dropdown` (boolean, optional): Indica se o botão tem um dropdown
- Todas as props padrão do HTML `<button>` (`onClick`, `disabled`, etc.)

#### Exemplo

```tsx
import { Button } from 'oms-ui-components'

<Button 
  variant="primary" 
  size="md" 
  label="Salvar"
  onClick={handleSave}
  disabled={isLoading}
/>
```

## Desenvolvimento

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação local

```bash
git clone <repository-url>
cd oms-ui-components
npm install
```

### Build

```bash
npm run build
```

### Desenvolvimento com watch mode

```bash
npm run dev
```

### Playground

Para testar os componentes durante o desenvolvimento:

```bash
cd playground
npm install
npm run dev
```

## Estrutura do projeto

```
oms-ui-components/
├── src/
│   ├── components/     # Componentes React
│   ├── styles/         # Estilos Tailwind
│   └── index.ts        # Exportações principais
├── dist/               # Build gerado
├── playground/         # App de teste local
└── package.json
```

## Licença

ISC
