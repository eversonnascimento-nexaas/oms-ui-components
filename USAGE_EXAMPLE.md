# Exemplo de Uso em Outro Projeto

Este é um exemplo de como usar a biblioteca `oms-ui-components` em outro projeto React.

## 1. Criar um novo projeto React (exemplo com Vite)

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

## 2. Instalar a biblioteca

```bash
npm install oms-ui-components
```

## 3. Importar o CSS da biblioteca

Edite o arquivo `src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'oms-ui-components/styles.css'  // ⬅️ Adicione esta linha
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## 4. Usar os componentes

Edite o arquivo `src/App.tsx`:

```tsx
import { Button } from 'oms-ui-components'

function App() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Meu App</h1>
      
      <div className="flex gap-2">
        <Button 
          variant="primary" 
          size="md"
          label="Botão Primário"
          onClick={() => alert('Clicou no primário!')}
        />
        
        <Button 
          variant="secondary" 
          size="md"
          label="Botão Secundário"
          onClick={() => alert('Clicou no secundário!')}
        />
        
        <Button 
          variant="danger" 
          size="sm"
          label="Deletar"
          onClick={() => alert('Ação de deletar!')}
        />
        
        <Button 
          variant="ghost" 
          size="lg"
          label="Ghost Button"
        />
      </div>

      <div className="mt-4">
        <Button 
          variant="primary"
          loading={true}
          label="Carregando..."
        />
      </div>
    </div>
  )
}

export default App
```

## 5. Rodar o projeto

```bash
npm run dev
```

## Configurando Tailwind no Projeto Consumidor (Opcional)

Se você quiser usar as mesmas classes Tailwind no seu projeto:

### 1. Instalar Tailwind

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Configurar tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 3. Adicionar ao CSS principal (src/index.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Agora você pode usar tanto os componentes da biblioteca quanto as classes Tailwind no seu projeto!

## TypeScript Support

A biblioteca já vem com definições de tipos TypeScript, então você terá autocomplete e type checking automáticos:

```tsx
import { Button } from 'oms-ui-components'

// O TypeScript irá sugerir as props disponíveis
<Button 
  variant="primary"  // ✅ TypeScript sabe as variantes disponíveis
  size="md"          // ✅ TypeScript sabe os tamanhos disponíveis
  label="Click me"   // ✅ TypeScript sabe que label é obrigatório
  onClick={handleClick}
  disabled={false}
  // ... todas as props do HTML button também funcionam
/>
```

## Estrutura Final do Projeto

```
my-app/
├── node_modules/
│   └── oms-ui-components/
│       └── dist/
│           ├── index.js
│           ├── index.cjs
│           ├── index.d.ts
│           └── index.css  ⬅️ Este CSS é importado
├── src/
│   ├── main.tsx          ⬅️ Importa 'oms-ui-components/styles.css'
│   └── App.tsx           ⬅️ Usa os componentes
└── package.json
```
