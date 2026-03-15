---
name: shadcn-ui
description: Expert guidance for integrating and building applications with shadcn/ui components.
---

# shadcn/ui Component Integration

shadcn/ui is a collection of reusable components that you copy into your project.

## Core Principles
- **Full ownership**: Components live in your codebase.
- **Complete customization**: Modify styling freely.
- **Zero runtime overhead**: No library bundle.

## Project Setup
```bash
npx shadcn@latest init
npx shadcn@latest add [component-name]
```

## The cn() Utility
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## Customization
- **Theme**: Edit `app/globals.css` variables.
- **Variants**: Use `class-variance-authority` (cva).
