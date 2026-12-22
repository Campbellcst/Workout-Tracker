const fs = require("fs");
const pool = require("../pool.js");

fs.readFile("./data/exercises.json", "utf8", async (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  const dataArr = JSON.parse(data);
  let name = "";
  let category = "";
  let target_muscle = "";
  let secondary_muscles = "";
  let equipment = "";
  let instructions = "";
  let external_id = null;

  for (i = 0; i < dataArr.length; i++) {
    name = dataArr[i].name;
    category = dataArr[i].category;
    target_muscle = dataArr[i].target;
    secondary_muscles = dataArr[i].secondary_muscles;
    equipment = dataArr[i].equipment;
    instructions = dataArr[i].instructions.en;
    external_id = dataArr[i].id;

    await pool.query(
      `INSERT INTO exercises (name, category, target_muscle, secondary_muscles, equipment, instructions, external_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    ON CONFLICT (name) DO NOTHING`,
      [
        name,
        category,
        target_muscle,
        secondary_muscles,
        equipment,
        instructions,
        external_id,
      ],
    );
  }
});
