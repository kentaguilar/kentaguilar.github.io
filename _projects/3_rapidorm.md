---
layout: project
title: RapidORM
description: Dynamic object-relational mapping for .NET that lets you run CRUD operations on the fly across SQL Server, MySQL and SQLite.
category: open-source
icon: fa-solid fa-database
accent: "#22c55e"
featured: true
importance: 3
tech: [C#, .NET, SQL Server, MySQL, SQLite, NuGet]
github: https://github.com/kentaguilar/RapidORM
---

**RapidORM** is an expressive, dynamic and easy-to-use object-relational mapping library for .NET. It lets developers focus on the behavior of their application instead of hand-composing queries for every database operation.

### Highlights

- **Multi-database support**: SQL Server, MySQL and SQLite.
- **Attribute-based mapping**: map classes to tables with `[TableName]`, `[ColumnName]` and `[IsPrimaryKey]`.
- **CRUD in a few lines** through a typed entity, for example `new SqlEntity<MyClass>()` and `GetAllObjects()`.
- **QueryBuilder** for complex joins and logic that need a hand-written query.
- **Published on NuGet** as the RapidORM library plus a core package with the MySQL and SQLite dependencies.
- **Tooling**: the companion [RapidEntityCreator](https://github.com/kentaguilar/RapidEntityCreator) generates model classes interactively, and [RapidORMSampleApp](https://github.com/kentaguilar/RapidORMSampleApp) shows it in action.

### Example

```c#
[TableName("department")]
public class Department
{
    [IsPrimaryKey(true)]
    [ColumnName("ID")]
    public int Id { get; set; }

    [ColumnName("Name")]
    public string Name { get; set; }

    private IDBEntity<Department> dbEntity = new SqlEntity<Department>();

    public IEnumerable<Department> All() => dbEntity.GetAllObjects();
}
```
