# Setup para Next.js

## Instalação

### 1. Instale a biblioteca e suas peer dependencies:

```bash
npm install @everson_nexaas/oms-ui-components \
  react-hook-form@^7.0.0 \
  @blueprintjs/core@^6.3.2 \
  @blueprintjs/datetime@^6.0.6 \
  @blueprintjs/datetime2@^3.0.6 \
  @blueprintjs/icons@^6.2.0 \
  @blueprintjs/select@^6.0.6 \
  date-fns@^2.30.0 \
  react-loading-skeleton@^3.3.1 \
  slick-carousel@^1.8.1
```

### 2. Importe os estilos no seu `app/layout.tsx` ou `_app.tsx`:

```tsx
// Para App Router (Next.js 13+)
import '@blueprintjs/icons/lib/css/blueprint-icons.css';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/datetime/lib/css/blueprint-datetime.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';
import '@blueprintjs/select/lib/css/blueprint-select.css';
import 'react-loading-skeleton/dist/skeleton.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '@iconscout/unicons/css/line.css'; // Se usar ícones Unicons
import '@everson_nexaas/oms-ui-components/styles.css';
```

### 3. Use os componentes:

```tsx
'use client'; // Necessário para Next.js 13+ App Router

import { DatePickerInput } from '@everson_nexaas/oms-ui-components';
import { useForm } from 'react-hook-form';

export default function MyPage() {
  const { control } = useForm();

  return (
    <DatePickerInput 
      control={control}
      name="birthDate"
      label="Data de nascimento"
    />
  );
}
```

## Importante ⚠️

- Certifique-se de que **react-hook-form** está instalado como dependency do seu projeto
- A versão do **react-hook-form** deve ser compatível (^7.0.0 ou superior)
- Para Next.js 13+ com App Router, use `'use client'` nos componentes que usam a biblioteca
- Importe os estilos do Blueprint **antes** dos estilos da biblioteca

## Solução de problemas

### Erro: `control._subscribe is not a function`

Isso ocorre quando há múltiplas instâncias do react-hook-form. Soluções:

1. **Verifique se react-hook-form está instalado:**
   ```bash
   npm list react-hook-form
   ```

2. **Se houver duplicatas, force a resolução única no package.json:**
   ```json
   {
     "overrides": {
       "react-hook-form": "^7.65.0"
     }
   }
   ```
   
   Ou para pnpm:
   ```json
   {
     "pnpm": {
       "overrides": {
         "react-hook-form": "^7.65.0"
       }
     }
   }
   ```

3. **Delete node_modules e reinstale:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### Erro de CSS não carregando

Certifique-se de que os imports estão na ordem correta (Blueprint antes da lib) e que o Next.js está configurado para carregar CSS de node_modules.
