---
layout: post
title: Python in 2 Minutes
date: 2026-12-04 09:00:00
description: The essentials of Python on a single page. Set a timer and read fast.
tags: python programming tutorial
categories: engineering
thumbnail: assets/img/posts/python-in-2-minutes.svg
---

{% include figure.liquid loading="eager" path="assets/img/posts/python-in-2-minutes.svg" class="img-fluid rounded z-depth-1" alt="A two-minute timer next to a Python code snippet" %}

Python is the language of automation, data and AI, and it is famously readable. Here is everything you need to start, in about two minutes.

### 0:00 - Run it

Install Python 3 from [python.org](https://www.python.org/), then:

```bash
python3 --version      # check it works ("python" on Windows)
python3 hello.py       # run a file
```

### 0:15 - Variables and types

No declarations, no semicolons. Indentation matters.

```python
name = "Kent"          # str
years = 20             # int
rating = 4.9           # float
is_leader = True       # bool

print(f"{name} has {years} years of experience")
```

### 0:30 - Collections

```python
skills = ["python", "go", "c#"]             # list (ordered, mutable)
point = (10, 20)                            # tuple (immutable)
team = {"lead": "Kent", "size": 8}          # dict (key -> value)
tags = {"ai", "automation"}                 # set (unique items)

skills.append("typescript")
print(team["lead"], len(skills))
```

### 0:50 - Control flow

```python
for skill in skills:
    if skill == "python":
        print("favorite!")
    elif skill.startswith("c"):
        print("compiled")
    else:
        print(skill)

count = 0
while count < 3:
    count += 1
```

### 1:10 - Functions

```python
def greet(name: str, excited: bool = False) -> str:
    message = f"Hello, {name}"
    return message + "!" if excited else message

print(greet("team", excited=True))
```

### 1:25 - Comprehensions (the Pythonic superpower)

```python
squares = [n * n for n in range(5)]            # [0, 1, 4, 9, 16]
evens = [n for n in range(10) if n % 2 == 0]
lengths = {s: len(s) for s in skills}          # dict comprehension
```

### 1:40 - Classes

```python
class Project:
    def __init__(self, name: str, done: bool = False):
        self.name = name
        self.done = done

    def finish(self) -> None:
        self.done = True

p = Project("site redesign")
p.finish()
```

### 1:50 - Errors and packages

```python
try:
    value = int("not a number")
except ValueError as err:
    print("oops:", err)
```

```bash
python3 -m venv .venv && source .venv/bin/activate   # isolated environment
pip install requests                                  # install a package
```

### 2:00 - Done

That is the core of Python. From here, pick a real problem, such as renaming files, calling an API, or cleaning a spreadsheet, and solve it. The fastest way to learn Python is to automate something that annoys you.
