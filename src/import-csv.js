import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const csvPath = path.resolve(__dirname, "../tasks.csv");
const apiBaseUrl = "http://localhost:3333";

function buildTaskKey(title, description) {
  return `${title.trim().toLowerCase()}::${description.trim().toLowerCase()}`;
}

async function importCsv() {
  const existingTasksResponse = await fetch(`${apiBaseUrl}/tasks`);
  const existingTasks = existingTasksResponse.ok
    ? await existingTasksResponse.json()
    : [];

  const existingTaskKeys = new Set(
    existingTasks.map((task) => buildTaskKey(task.title, task.description)),
  );

  const parser = fs.createReadStream(csvPath).pipe(
    parse({
      delimiter: ",",
      from_line: 2,
      trim: true,
      skip_empty_lines: true,
    }),
  );

  let importedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;

  for await (const [title, description] of parser) {
    if (!title || !description) {
      continue;
    }

    const taskKey = buildTaskKey(title, description);

    if (existingTaskKeys.has(taskKey)) {
      skippedCount++;
      continue;
    }

    const response = await fetch(`${apiBaseUrl}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description }),
    });

    if (!response.ok) {
      failedCount++;
      continue;
    }

    existingTaskKeys.add(taskKey);
    importedCount++;
  }

  console.log(
    `Importacao concluida. ${importedCount} novas, ${skippedCount} duplicadas, ${failedCount} falhas.`,
  );
}

importCsv().catch((error) => {
  console.error("Erro ao importar CSV:", error.message);
});
