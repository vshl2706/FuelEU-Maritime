import { PrismaClient } from "@prisma/client";
import { Route } from "../../../core/domain/entities/Route";

const prisma = new PrismaClient();

export class RouteRepository {
  async getAll(): Promise<Route[]> {
    return prisma.route.findMany();
  }

  async getBaseline(): Promise<Route | null> {
    return prisma.route.findFirst({ where: { isBaseline: true } });
  }

  async setBaseline(id: number): Promise<void> {
    await prisma.route.updateMany({ data: { isBaseline: false } });
    await prisma.route.update({ where: { id }, data: { isBaseline: true } });
  }
}
