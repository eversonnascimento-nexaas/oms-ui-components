# Como Usar Imagens e Assets na Biblioteca

## ✅ Funciona Perfeitamente!

Você pode adicionar imagens, logos e outros assets na pasta `src/assets/` e eles serão incluídos automaticamente no build.

## Tipos de Assets Suportados

- ✅ **PNG** - Imagens
- ✅ **JPG/JPEG** - Fotos
- ✅ **SVG** - Vetores (como arquivo)
- ✅ **GIF** - Animações
- ✅ **WEBP** - Imagens otimizadas

## Como Usar

### 1. Adicione a imagem em `src/assets/`

```
src/
  assets/
    logo.png          ← Coloque sua imagem aqui
    icon.svg
    banner.jpg
```

### 2. Importe e use no seu componente

```tsx
import React from "react";
import logo from "../assets/logo.png";

export const MyComponent = () => {
  return (
    <div>
      <img src={logo} alt="Logo" width={100} height={100} />
    </div>
  );
};
```

### 3. Faça o build

```bash
npm run build
```

## O que Acontece no Build?

1. O tsup detecta o import da imagem
2. Copia a imagem para a pasta `dist/`
3. Gera um nome com hash único (ex: `logo-ABC123.png`)
4. Atualiza automaticamente o caminho no código compilado
5. Quando publicado no npm, a imagem vai junto!

## Exemplo Real - Componente Logo

```tsx
// src/components/Logo.tsx
import React from "react";
import myLogo from "../assets/my-company-logo.png";

export const Logo: React.FC<{ size?: number }> = ({ size = 100 }) => {
  return (
    <img 
      src={myLogo} 
      alt="Company Logo" 
      width={size}
      height={size}
    />
  );
};
```

## SVG como Componente React (Recomendado para ícones)

Para ícones que você quer customizar com CSS:

```tsx
// src/assets/MyIcon.tsx
import React from "react";

export const MyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="..." fill="currentColor" />
  </svg>
);
```

Vantagens:
- Herda a cor do texto (`currentColor`)
- Pode aplicar classes CSS
- Melhor para ícones e animações

## SVG como Arquivo (Para logos complexos)

```tsx
import logo from "../assets/complex-logo.svg";

<img src={logo} alt="Logo" />
```

Use quando:
- Logo tem cores fixas
- SVG é muito complexo
- Não precisa customizar

## Estrutura Recomendada

```
src/
  assets/
    images/
      logo.png
      banner.jpg
    icons/
      CheckIcon.tsx
      CloseIcon.tsx
    spinner.tsx
  components/
    Logo.tsx
    Button.tsx
```

## ⚠️ Importante: Package.json

O `package.json` já está configurado para incluir a pasta `dist`:

```json
{
  "files": [
    "dist"
  ]
}
```

Todos os assets que estão em `dist/` serão publicados no npm!

## Testando Localmente

1. Faça o build: `npm run build`
2. Verifique se a imagem está em `dist/`: `ls dist/`
3. Inicie o playground: `cd playground && npm run dev`
4. Use o componente que importa a imagem

## Exemplo Completo

```tsx
// 1. Adicione src/assets/logo.png

// 2. Crie src/components/Header.tsx
import React from "react";
import logo from "../assets/logo.png";

export const Header = () => {
  return (
    <header className="flex items-center gap-4">
      <img src={logo} alt="Logo" width={50} height={50} />
      <h1>Minha Aplicação</h1>
    </header>
  );
};

// 3. Exporte em src/index.ts
export * from "./components/Header";

// 4. Build
npm run build

// 5. Use em outros projetos
import { Header } from 'oms-ui-components';
```

## 🎉 Pronto!

Agora você pode adicionar qualquer imagem em `src/assets/` e ela será incluída automaticamente no build da biblioteca!
