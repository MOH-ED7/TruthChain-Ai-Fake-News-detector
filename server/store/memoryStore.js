import crypto from "node:crypto";

const users = [];
const analyses = [];

export function memoryCreateUser({ name, email, passwordHash, role = "user" }) {
  const user = {
    id: `usr_${crypto.randomBytes(8).toString("hex")}`,
    name,
    email,
    passwordHash,
    role,
    createdAt: new Date(),
  };
  users.push(user);
  return user;
}

export function memoryFindUserByEmail(email) {
  return users.find((u) => u.email === email) || null;
}

export function memoryFindUserById(id) {
  return users.find((u) => u.id === id) || null;
}

export function memoryUserCount() {
  return users.length;
}

export function memoryUpdateUser(id, next) {
  const user = users.find((u) => u.id === id);
  if (!user) {
    return null;
  }
  if (next.name) {
    user.name = next.name;
  }
  if (next.email) {
    user.email = next.email;
  }
  return user;
}

export function memoryCreateAnalysis(data) {
  const item = {
    id: `anl_${crypto.randomBytes(8).toString("hex")}`,
    ...data,
    createdAt: new Date(),
  };
  analyses.unshift(item);
  return item;
}

export function memoryGetAnalysisById(id) {
  return analyses.find((a) => a.id === id) || null;
}

export function memoryListAnalyses({ userId, limit }) {
  const filtered = userId ? analyses.filter((a) => a.userId === userId) : analyses;
  return filtered.slice(0, limit);
}

export function memoryClaimLegacyAnalyses(userId) {
  let updated = 0;
  for (const item of analyses) {
    if (!item.userId) {
      item.userId = userId;
      updated += 1;
    }
  }
  return updated;
}

export function memoryStats(userId) {
  const scoped = userId ? analyses.filter((a) => a.userId === userId) : analyses;
  const total = scoped.length;
  const real = scoped.filter((a) => a.resultType === "real").length;
  const fake = scoped.filter((a) => a.resultType === "fake").length;
  const suspicious = scoped.filter((a) => a.resultType === "suspicious").length;
  return { total, real, fake, suspicious };
}

export function memoryRecent(limit = 8) {
  return analyses.slice(0, limit);
}

export function memoryAll() {
  return analyses;
}
