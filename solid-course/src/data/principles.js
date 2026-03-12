const principles = [
  {
    letter: "S", name: "Single Responsibility", subtitle: "One class, one job", color: "#FF6B35",
    definition: "A class should have only ONE reason to change. Every class should be responsible for a single part of the functionality.",
    keyIdea: "If a class does too many things, changing one thing may break another. Split responsibilities into separate classes.",
    bad: {
      title: "❌ Violates SRP",
      code: `class UserManager {\n  getUserData() {\n    return this.user;\n  }\n  // Wrong: DB logic here\n  saveToDatabase() {\n    db.save(this.user);\n  }\n  // Wrong: Email logic here\n  sendWelcomeEmail() {\n    email.send(this.user.email);\n  }\n}`,
      explanation: "3 responsibilities in 1 class. Changing email logic forces you to touch UserManager — risking bugs elsewhere."
    },
    good: {
      title: "✅ Follows SRP",
      code: `class User {\n  getData() { return this.data; }\n}\n\nclass UserRepository {\n  save(user) { db.save(user); }\n}\n\nclass UserEmailService {\n  sendWelcome(user) {\n    email.send(user.data.email);\n  }\n}`,
      explanation: "3 classes, each with ONE job. Email changes don't touch User or UserRepository."
    },
    exam: [
      { q: "What does SRP stand for?", a: "Single Responsibility Principle" },
      { q: "How many reasons to change should a class have?", a: "Only ONE reason to change" },
      { q: "Main benefit of SRP?", a: "Changes in one area don't break unrelated functionality" }
    ]
  },
  {
    letter: "O", name: "Open/Closed", subtitle: "Open for extension, closed for modification", color: "#4ECDC4",
    definition: "Software entities should be OPEN for extension but CLOSED for modification. Add features by extending, not editing existing code.",
    keyIdea: "Once a class is tested and working, don't change it. Extend it via inheritance or interfaces instead.",
    bad: {
      title: "❌ Violates OCP",
      code: `class AreaCalculator {\n  calculate(shape) {\n    if (shape.type === 'circle') {\n      return Math.PI * shape.r ** 2;\n    }\n    if (shape.type === 'rect') {\n      return shape.w * shape.h;\n    }\n    // Adding triangle REQUIRES editing!\n  }\n}`,
      explanation: "Every new shape requires modifying AreaCalculator. This risks breaking existing shapes."
    },
    good: {
      title: "✅ Follows OCP",
      code: `class Shape {\n  area() { throw new Error('Implement!'); }\n}\nclass Circle extends Shape {\n  area() { return Math.PI * this.r ** 2; }\n}\nclass Rectangle extends Shape {\n  area() { return this.w * this.h; }\n}\n// Add Triangle WITHOUT touching anything!\nclass Triangle extends Shape {\n  area() { return 0.5 * this.b * this.h; }\n}`,
      explanation: "New shapes extend Shape. The calculator calls .area() on any shape — zero modification needed!"
    },
    exam: [
      { q: "What does 'open for extension' mean?", a: "You can add new behavior by creating subclasses / implementing interfaces" },
      { q: "What does 'closed for modification' mean?", a: "You shouldn't edit existing, tested code to add features" },
      { q: "What pattern enables OCP?", a: "Inheritance / Polymorphism / Interfaces" }
    ]
  },
  {
    letter: "L", name: "Liskov Substitution", subtitle: "Subtypes must be substitutable for base types", color: "#A855F7",
    definition: "Objects of a subclass should be replaceable with objects of the parent class WITHOUT breaking the application.",
    keyIdea: "If class B extends class A, you should be able to use B wherever A is used — same behavior, no surprises.",
    bad: {
      title: "❌ Violates LSP",
      code: `class Bird {\n  fly() { return "Flying!"; }\n}\n\nclass Penguin extends Bird {\n  fly() {\n    throw new Error("Can't fly!");\n  }\n}\n\nfunction letFly(bird) {\n  bird.fly(); // crashes for Penguin\n}`,
      explanation: "Penguin extends Bird but can't fly. Substituting Penguin for Bird crashes the program."
    },
    good: {
      title: "✅ Follows LSP",
      code: `class Bird {\n  eat() { return "Eating!"; }\n}\n\nclass FlyingBird extends Bird {\n  fly() { return "Flying!"; }\n}\n\nclass Penguin extends Bird {\n  swim() { return "Swimming!"; }\n}\n\nclass Eagle extends FlyingBird {\n  fly() { return "Soaring!"; }\n}`,
      explanation: "Penguin only extends Bird (eat). Eagle extends FlyingBird (fly). No broken substitutions!"
    },
    exam: [
      { q: "Who formulated LSP?", a: "Barbara Liskov (1987)" },
      { q: "What must be true for LSP?", a: "A subclass must work correctly anywhere its parent class is used" },
      { q: "Classic LSP violation example?", a: "Penguin extends Bird with a fly() that throws an error" }
    ]
  },
  {
    letter: "I", name: "Interface Segregation", subtitle: "No client should depend on unused methods", color: "#F59E0B",
    definition: "Clients should NOT be forced to depend on interfaces they do not use. Split large interfaces into smaller, specific ones.",
    keyIdea: "A class shouldn't implement methods it doesn't need. Prefer many small interfaces over one large 'fat' interface.",
    bad: {
      title: "❌ Violates ISP",
      code: `interface Worker {\n  work();\n  eat();\n  sleep();\n}\n\nclass Robot implements Worker {\n  work() { return "Working!"; }\n  eat()  { throw new Error("N/A"); }\n  sleep(){ throw new Error("N/A"); }\n}`,
      explanation: "Robot is forced to implement eat() and sleep() — methods it will never use. Classic fat interface!"
    },
    good: {
      title: "✅ Follows ISP",
      code: `interface Workable  { work();  }\ninterface Eatable   { eat();   }\ninterface Sleepable { sleep(); }\n\nclass Human implements\n  Workable, Eatable, Sleepable {\n  work()  { return "Working!"; }\n  eat()   { return "Eating!";  }\n  sleep() { return "Sleeping!";}\n}\n\nclass Robot implements Workable {\n  work() { return "Working!"; }\n}`,
      explanation: "Robot only implements Workable. Human implements all three. No forced empty methods!"
    },
    exam: [
      { q: "What is a 'fat interface'?", a: "An interface with too many methods, forcing irrelevant implementations on classes" },
      { q: "Solution to ISP violations?", a: "Split large interfaces into smaller, focused ones" },
      { q: "ISP violation symptom?", a: "Classes that throw NotImplementedException or have empty method bodies" }
    ]
  },
  {
    letter: "D", name: "Dependency Inversion", subtitle: "Depend on abstractions, not concretions", color: "#10B981",
    definition: "High-level modules should NOT depend on low-level modules. Both should depend on abstractions. Details should depend on abstractions.",
    keyIdea: "Don't hardcode dependencies. Inject them via interfaces so you can swap implementations easily.",
    bad: {
      title: "❌ Violates DIP",
      code: `class MySQLDatabase {\n  save(data) { console.log("MySQL"); }\n}\n\nclass UserService {\n  constructor() {\n    this.db = new MySQLDatabase();\n  }\n  saveUser(user) {\n    this.db.save(user);\n  }\n}`,
      explanation: "UserService is locked to MySQL. To switch databases, you must rewrite UserService."
    },
    good: {
      title: "✅ Follows DIP",
      code: `class Database {\n  save(data) { throw new Error('Implement!'); }\n}\nclass MySQL extends Database {\n  save(d) { console.log("MySQL"); }\n}\nclass Postgres extends Database {\n  save(d) { console.log("Postgres"); }\n}\nclass UserService {\n  constructor(db) {\n    this.db = db;\n  }\n  saveUser(u) { this.db.save(u); }\n}\nconst s = new UserService(new Postgres());`,
      explanation: "UserService depends on the Database abstraction. Swap any DB without changing business logic!"
    },
    exam: [
      { q: "Two rules of DIP?", a: "1. High-level modules depend on abstractions. 2. Abstractions don't depend on details." },
      { q: "Technique that implements DIP?", a: "Dependency Injection — passing dependencies via constructor or method parameters" },
      { q: "Main benefit of DIP?", a: "Easy to swap implementations (databases, APIs) without changing business logic" }
    ]
  }
];

export default principles;