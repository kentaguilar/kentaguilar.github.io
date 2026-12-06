---
layout: post
title: TypeScript in 15 Minutes
date: 2026-12-05 09:00:00
description: A fast, practical tour of TypeScript for developers who already know some JavaScript.
tags: typescript javascript programming tutorial
categories: engineering
thumbnail: assets/img/posts/typescript-in-15-minutes.svg
toc:
  sidebar: left
---

{% include figure.liquid loading="eager" path="assets/img/posts/typescript-in-15-minutes.svg" class="img-fluid rounded z-depth-1" alt="A TypeScript interface definition with a fifteen-minute progress ring" %}

TypeScript is JavaScript with types. You write the same code you already know, add type annotations where they help, and the compiler catches whole classes of bugs before your users do. Give me 15 minutes.

## Minute 0-2: Setup

```bash
npm install --save-dev typescript
npx tsc --init          # creates tsconfig.json
npx tsc                 # compiles .ts files to .js
```

Turn on `"strict": true` in `tsconfig.json`. It is the setting that makes TypeScript worth using.

## Minute 2-4: Basic types

```typescript
let name: string = "Kent";
let years: number = 20;
let active: boolean = true;
let skills: string[] = ["go", "c#", "python"];
let pair: [string, number] = ["age", 42]; // tuple

// Usually you do not need annotations: TypeScript infers them.
let city = "Manila"; // inferred as string
city = 42; // Error: Type 'number' is not assignable to type 'string'
```

Avoid `any`, which switches type checking off. If you truly do not know a type yet, use `unknown` and narrow it before use.

## Minute 4-6: Functions

```typescript
function greet(name: string, excited = false): string {
  return excited ? `Hello, ${name}!` : `Hello, ${name}`;
}

const add = (a: number, b: number): number => a + b;

function log(message: string, level?: "info" | "warn"): void {
  console.log(`[${level ?? "info"}] ${message}`);
}
```

Optional parameters use `?`, defaults work as in JavaScript, and `void` means "returns nothing useful".

## Minute 6-8: Objects, interfaces and type aliases

```typescript
interface User {
  id: number;
  name: string;
  email?: string; // optional
  readonly createdAt: Date; // cannot be reassigned
}

type Role = "admin" | "lead" | "developer"; // union of literal types

type Member = User & { role: Role }; // intersection

const kent: Member = {
  id: 1,
  name: "Kent",
  role: "lead",
  createdAt: new Date(),
};
```

Rule of thumb: use `interface` for object shapes you may extend, and `type` for unions, intersections and everything else.

## Minute 8-10: Narrowing

Union types force you to handle every case, and TypeScript understands your checks.

```typescript
type Result = { ok: true; data: string } | { ok: false; error: string };

function show(result: Result) {
  if (result.ok) {
    console.log(result.data); // TypeScript knows data exists here
  } else {
    console.error(result.error); // and error exists here
  }
}

function len(value: string | string[]) {
  return typeof value === "string" ? value.length : value.join("").length;
}
```

## Minute 10-12: Generics

Generics let one function or type work with many types without losing type safety.

```typescript
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]); // number | undefined
const s = first(["a", "b"]); // string | undefined

interface ApiResponse<T> {
  status: number;
  data: T;
}

async function getJson<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  return { status: res.status, data: (await res.json()) as T };
}

const users = await getJson<User[]>("/api/users");
users.data[0].name; // fully typed
```

## Minute 12-14: Utility types

Built-in helpers transform existing types so you do not repeat yourself.

```typescript
type UserPreview = Pick<User, "id" | "name">;
type UserUpdate = Partial<User>; // every field optional
type FrozenUser = Readonly<User>;
type PublicUser = Omit<User, "email">;
type RoleCount = Record<Role, number>;

const counts: RoleCount = { admin: 1, lead: 2, developer: 8 };
```

## Minute 14-15: Classes and what to do next

```typescript
class Project {
  private tasks: string[] = [];

  constructor(public readonly name: string) {}

  add(task: string): this {
    this.tasks.push(task);
    return this;
  }

  get count(): number {
    return this.tasks.length;
  }
}

const site = new Project("portfolio").add("design").add("deploy");
console.log(site.name, site.count); // "portfolio" 2
```

**Next steps:**

1. Rename one `.js` file in a real project to `.ts` and fix what the compiler finds.
2. Keep `strict` on and resist `any`.
3. Let your editor do the work: hover for types, rename symbols safely, and trust the red squiggles.

That is TypeScript. Fifteen minutes to learn the basics, and a career-long reduction in "undefined is not a function".
