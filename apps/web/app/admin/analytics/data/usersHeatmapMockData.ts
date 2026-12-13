import {
  USERS_MOCK_DATA,
  getUserCount,
} from "./usersMockData";

import type {
  UserMetric,
  UsersPeriod,
} from "./usersMockData";

export interface UsersHeatmapCell {
  dayIndex: number;
  day: string;
  hour: number;
  users: number;
}

export interface UsersDailyPoint {
  dayIndex: number;
  day: string;
  users: number;
}

export const USERS_DAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

const DAY_WEIGHTS = [1.05, 1.12, 1.08, 1.15, 1.28, 1.2, 0.82];

const getHourWeight = (hour: number) => {
  if (hour >= 0 && hour < 6) return 0.12 + hour * 0.015;
  if (hour >= 6 && hour < 10) return 0.55 + (hour - 6) * 0.12;
  if (hour >= 10 && hour < 14) return 1.05;
  if (hour >= 14 && hour < 18) return 0.9;
  if (hour >= 18 && hour < 22) return 1.25;
  return 0.55;
};

const getTotalUsers = (
  period: UsersPeriod,
  metric: UserMetric
) => {
  const points = USERS_MOCK_DATA[period].points;

  return points.reduce(
    (total, point) => total + getUserCount(point, metric),
    0
  );
};

export const getUsersHeatmapData = (
  period: UsersPeriod,
  metric: UserMetric = "online"
): UsersHeatmapCell[] => {
  const totalUsers = getTotalUsers(period, metric);

  const weightedCells: {
    dayIndex: number;
    day: string;
    hour: number;
    weight: number;
    exact: number;
    users: number;
    remainder: number;
  }[] = [];

  let totalWeight = 0;

  USERS_DAYS.forEach((day, dayIndex) => {
    for (let hour = 0; hour < 24; hour++) {
      const weight =
        (DAY_WEIGHTS[dayIndex] ?? 1) * getHourWeight(hour);

      totalWeight += weight;

      weightedCells.push({
        dayIndex,
        day,
        hour,
        weight,
        exact: 0,
        users: 0,
        remainder: 0,
      });
    }
  });

  if (totalUsers <= 0 || totalWeight <= 0) {
    return weightedCells.map(({ dayIndex, day, hour }) => ({
      dayIndex,
      day,
      hour,
      users: 0,
    }));
  }

  let assignedTotal = 0;

  weightedCells.forEach((cell) => {
    const exact = (cell.weight / totalWeight) * totalUsers;
    const users = Math.floor(exact);

    cell.exact = exact;
    cell.users = users;
    cell.remainder = exact - users;

    assignedTotal += users;
  });

  const remaining = totalUsers - assignedTotal;

  const rankedCells = [...weightedCells].sort(
    (a, b) => b.remainder - a.remainder
  );

  for (let index = 0; index < remaining; index++) {
    const cell = rankedCells[index];

    if (cell) cell.users += 1;
  }

  return weightedCells.map(({ dayIndex, day, hour, users }) => ({
    dayIndex,
    day,
    hour,
    users,
  }));
};

export const getUsersDailyData = (
  period: UsersPeriod,
  metric: UserMetric = "online"
): UsersDailyPoint[] => {
  const heatmap = getUsersHeatmapData(period, metric);

  return USERS_DAYS.map((day, dayIndex) => ({
    dayIndex,
    day,
    users: heatmap
      .filter((cell) => cell.dayIndex === dayIndex)
      .reduce((total, cell) => total + cell.users, 0),
  }));
};