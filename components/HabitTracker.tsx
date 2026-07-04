"use client";

import { FormEvent, useEffect, useState } from "react";

type Habit = {
  id: string;
  name: string;
  doneToday: boolean;
  createdAt: string;
};

const STORAGE_KEY = "my-first-app-habits";

function loadHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Habit[]) : [];
  } catch {
    return [];
  }
}

function saveHabits(habits: Habit[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setHabits(loadHabits());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveHabits(habits);
  }, [habits, ready]);

  function handleAdd(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setHabits((prev) => [
      {
        id: crypto.randomUUID(),
        name: trimmed,
        doneToday: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setName("");
  }

  function toggleDone(id: string) {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, doneToday: !habit.doneToday } : habit,
      ),
    );
  }

  function removeHabit(id: string) {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  }

  const doneCount = habits.filter((h) => h.doneToday).length;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
      <header className="space-y-2 text-center">
        <p className="text-sm font-medium text-emerald-600">Vibe Coding 练习</p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          你好，习惯打卡 👋
        </h1>
        <p className="text-zinc-600">
          添加习惯，点击完成。数据保存在浏览器 localStorage。
        </p>
      </header>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例如：每天喝 8 杯水"
          className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none ring-emerald-500 focus:ring-2"
        />
        <button
          type="submit"
          className="rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          添加
        </button>
      </form>

      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between text-sm text-zinc-500">
          <span>共 {habits.length} 个习惯</span>
          <span>
            今日完成 {doneCount}/{habits.length}
          </span>
        </div>

        {!ready ? (
          <p className="py-8 text-center text-zinc-400">加载中…</p>
        ) : habits.length === 0 ? (
          <p className="py-8 text-center text-zinc-400">
            还没有习惯，添加第一个吧
          </p>
        ) : (
          <ul className="space-y-2">
            {habits.map((habit) => (
              <li
                key={habit.id}
                className="flex items-center gap-3 rounded-xl border border-zinc-100 px-3 py-3"
              >
                <button
                  type="button"
                  onClick={() => toggleDone(habit.id)}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                    habit.doneToday
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-zinc-300 bg-white"
                  }`}
                  aria-label={habit.doneToday ? "标记未完成" : "标记完成"}
                >
                  {habit.doneToday ? "✓" : ""}
                </button>
                <span
                  className={`flex-1 ${
                    habit.doneToday
                      ? "text-zinc-400 line-through"
                      : "text-zinc-800"
                  }`}
                >
                  {habit.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeHabit(habit.id)}
                  className="text-sm text-zinc-400 transition hover:text-red-500"
                >
                  删除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
