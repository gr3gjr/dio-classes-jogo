class Hero {
  constructor(name, age, type) {
    this.name = name;
    this.age = age;
    this.type = type;
  }

  attack() {
    let attackType = "";

    if (this.type === "mago") {
      attackType = "usou magia";
    } else if (this.type === "guerreiro") {
      attackType = "usou espada";
    } else if (this.type === "monge") {
      attackType = "usou artes marciais";
    } else if (this.type === "ninja") {
      attackType = "usou shuriken";
    } else {
      attackType = "usou um ataque desconhecido";
    }

    console.log(`O ${this.type} atacou usando ${attackType}`);
  }
}

const heroes = [
  new Hero("Merlin", 150, "mago"),
  new Hero("Arthur", 35, "guerreiro"),
  new Hero("Lee", 28, "monge"),
  new Hero("Hanzo", 30, "ninja")
];

for (let i = 0; i < heroes.length; i++) {
  heroes[i].attack();
}