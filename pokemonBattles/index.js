#!/usr/bin/env node
import axios from "axios";
import inquirer from "inquirer";
import chalk from "chalk";

async function getPokemon(name) {
  const url = `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`;
  const res = await axios.get(url);

//   console.log(res.data);

  const validMoves = [];
  for (let move of res.data.moves) {
    const moveUrl = move.move.url;
    try {
      const moveData = await axios.get(moveUrl);
      const { name, power, accuracy } = moveData.data;
      if (power && accuracy) {
        validMoves.push({ name, power, accuracy });
      }
      if (validMoves.length >= 5) break;
    } catch {
      continue;
    }
  }

  return {
    name: res.data.name,
    hp: res.data.stats.find(s => s.stat.name === "hp").base_stat,
    attack: res.data.stats.find(s => s.stat.name === "attack").base_stat,
    moves: validMoves,
  };
}

async function choosePokemon() {
  const { pokemonName } = await inquirer.prompt([
    {
      type: "input",
      name: "pokemonName",
      message: "Choose your Pokémon:",
      validate: input => input.trim() ? true : "Please enter a Pokémon name",
    },
  ]);

  try {
    const pokemon = await getPokemon(pokemonName);
    console.log(chalk.green(`\nYou chose ${pokemon.name} (HP: ${pokemon.hp}, ATK: ${pokemon.attack})`));
    console.log(chalk.yellow(`Your moves:`));
    pokemon.moves.forEach((m, i) => {
      console.log(`  ${i + 1}. ${m.name} (Power: ${m.power}, Accuracy: ${m.accuracy}%)`);
    });
    return pokemon;
  } catch (error) {
    console.log(chalk.red("Pokémon not found. Try again!"));
    return choosePokemon();
  }
}

async function getRandomPokemon() {
  const randomId = Math.floor(Math.random() * 150) + 1; // Gen 1
  const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;
  const res = await axios.get(url);

  const validMoves = [];
  for (let move of res.data.moves) {
    const moveUrl = move.move.url;
    try {
      const moveData = await axios.get(moveUrl);
      const { name, power, accuracy } = moveData.data;
      if (power && accuracy) validMoves.push({ name, power, accuracy });
      if (validMoves.length >= 5) break;
    } catch {
      continue;
    }
  }

  return {
    name: res.data.name,
    hp: res.data.stats.find(s => s.stat.name === "hp").base_stat,
    attack: res.data.stats.find(s => s.stat.name === "attack").base_stat,
    moves: validMoves,
  };
}

function attack(attacker, defender, move) {
  console.log(chalk.cyan(`${attacker.name} uses ${move.name}!`));

  if (attacker.attack <= defender.attack) {
    console.log(chalk.gray("But it failed! Opponent's attack is too high."));
    return 0;
  }

  const hitChance = Math.random() * 100;
  if (hitChance > move.accuracy) {
    console.log(chalk.gray("The attack missed!"));
    return 0;
  }

  const damage = move.power;
  console.log(chalk.green(`It hits! ${move.name} deals ${damage} damage.`));
  return damage;
}

async function battle(player, enemy) {
  console.log(chalk.yellow(`\nA wild ${enemy.name.toUpperCase()} appeared!`));

  let playerHP = player.hp;
  let enemyHP = enemy.hp;

  while (playerHP > 0 && enemyHP > 0) {
    console.log(chalk.cyan(`\nYour HP: ${playerHP} | ${enemy.name}'s HP: ${enemyHP}`));

    const { moveChoice } = await inquirer.prompt([
      {
        type: "list",
        name: "moveChoice",
        message: "Choose your move:",
        choices: player.moves.map((m, i) => ({
          name: `${m.name} (Power: ${m.power}, Acc: ${m.accuracy}%)`,
          value: i,
        })),
      },
    ]);

    const playerMove = player.moves[moveChoice];
    const enemyMove = enemy.moves[Math.floor(Math.random() * enemy.moves.length)];

    const dmgToEnemy = attack(player, enemy, playerMove);
    enemyHP -= dmgToEnemy;
    if (enemyHP <= 0) {
      console.log(chalk.bold.green(`\nYou defeated ${enemy.name}! 🎉`));
      break;
    }

    const dmgToPlayer = attack(enemy, player, enemyMove);
    playerHP -= dmgToPlayer;
    if (playerHP <= 0) {
      console.log(chalk.bold.red(`\n${player.name} fainted... :(`));
      break;
    }
  }
}

async function main() {
  console.log(chalk.blue.bold("\nWelcome to PokéCLI Battle!"));
  const player = await choosePokemon();
  const enemy = await getRandomPokemon();

  console.log(chalk.yellow(`\nOpponent chose ${enemy.name} (HP: ${enemy.hp}, ATK: ${enemy.attack})`));
  await battle(player, enemy);
}

main();
