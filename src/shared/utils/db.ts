import { PrismaClient } from '@prisma/client';


declare global {
  var _prisma: PrismaClient | undefined;
}

export const prisma =
  global._prisma ||
  new PrismaClient({
     log: ['query']
    // log: ['query', 'info', 'warn', 'error'],
  });

// В режиме разработки (когда NODE_ENV не 'production') мы сохраняем
// созданный инстанс в глобальный объект.
// При следующем hot-reload код выше возьмет уже существующий инстанс
// из `global.prisma` и не будет создавать новый.
if (process.env.NODE_ENV !== 'production') {
  global._prisma = prisma;
}