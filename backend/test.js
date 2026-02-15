const { pipeline } = require("@xenova/transformers");

async function run() {
  const classifier = await pipeline(
    "text-classification",
    "Xenova/toxic-bert"
  );

  const result = await classifier(
    "I love you to the moon and back"
  );

  console.log(result);
  console.log(result[0]);
  console.log(result[0].label);
  console.log(result[0].score);
}

run();
