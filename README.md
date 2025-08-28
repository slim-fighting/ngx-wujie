# ngx-wujie

Angular wrapper for [wujie](https://github.com/Tencent/wujie) micro-frontend framework.

## Installation

```bash
npm install ngx-wujie
```

## Usage

### 1. Import the module

```typescript
// in module
import { NgxWujieComponent } from "ngx-wujie";

@NgModule({
  imports: [NgxWujieComponent],
})
export class AppModule {}

//in standalone component

import { NgxWujieComponent } from "ngx-wujie";
@Component({
  selector: "app-root",
  imports: [NgxWujieComponent],
  standalone: true,
})
export class AppComponent {}
```

### 2. Use the component

```html
<ngx-wujie [name]="'micro-app'" [url]="'http://localhost:3000'" [sync]="true" [alive]="true" [props]="{ data: 'from main app' }" (mount)="onMount($event)" (unmount)="onUnmount($event)" (error)="onError($event)"> </ngx-wujie>
```

## API

### Inputs

- `name`: The name of the micro-frontend application
- `url`: The URL of the micro-frontend application
- `sync`: Whether to load the micro-frontend synchronously
- `alive`: Whether to keep the micro-frontend alive when switching
- `props`: Props to pass to the micro-frontend
- `fetch`: Custom fetch function
- `fiber`: Whether to use fiber mode
- `degrade`: Whether to degrade to iframe mode
- `plugins`: Custom plugins
- `replace`: Whether to replace the current page
- `attrs`: Custom attributes

### Outputs

- `mount`: Emitted before the micro-frontend is mounted
- `unmount`: Emitted after the micro-frontend is unmounted
- `error`: Emitted when an error occurs

## Development

### Build the library

```bash
npm run build:lib
```

### Test the library

```bash
npm run test:lib
```

### Package the library

```bash
npm run package
```

### Publish to npm

```bash
npm run publish:lib
```

## License

MIT
