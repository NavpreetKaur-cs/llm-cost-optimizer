import fs from "node:fs/promises";

import path from "node:path";


const LEDGER_PATH = path.resolve("usage-ledger.json");

const DAILY_LIMIT = 5;


interface Ledger {
  date: string;
  spent: number;
  reserved: number;
}


let queue: Promise<void> = Promise.resolve();


function withLock<T>(
  operation: () => Promise<T>
): Promise<T> {

  const result = queue.then(operation);

  queue = result.then(
    () => undefined,
    () => undefined
  );

  return result;
}


async function readLedger(): Promise<Ledger> {

  const today = new Date().toISOString().slice(0, 10);

  try {

    const data = await fs.readFile(
      LEDGER_PATH,
      "utf-8"
    );

    const ledger = JSON.parse(data) as Ledger;

    if (ledger.date !== today) {
      return {
        date: today,
        spent: 0,
        reserved: 0
      };
    }

    return ledger;

  } catch {

    return {
      date: today,
      spent: 0,
      reserved: 0
    };

  }
}


async function writeLedger(ledger: Ledger) {

  const temporaryPath = `${LEDGER_PATH}.tmp`;

  await fs.writeFile(
    temporaryPath,
    JSON.stringify(ledger, null, 2)
  );

  await fs.rename(
    temporaryPath,
    LEDGER_PATH
  );

}


export async function reserveBudget(amount: number) {

  return withLock(async () => {

    const ledger = await readLedger();

    if (
      ledger.spent +
      ledger.reserved +
      amount > DAILY_LIMIT
    ) {

      throw new Error(
        "Daily AI spending limit reached"
      );

    }

    ledger.reserved += amount;

    await writeLedger(ledger);

    return true;

  });

}


export async function settleBudget(
  reservedAmount: number,
  actualAmount: number
) {

  return withLock(async () => {

    const ledger = await readLedger();

    ledger.reserved = Math.max(
      0,
      ledger.reserved - reservedAmount
    );

    ledger.spent += actualAmount;

    await writeLedger(ledger);

  });

}


export async function releaseBudget(amount: number) {

  return withLock(async () => {

    const ledger = await readLedger();

    ledger.reserved = Math.max(
      0,
      ledger.reserved - amount
    );

    await writeLedger(ledger);

  });

}