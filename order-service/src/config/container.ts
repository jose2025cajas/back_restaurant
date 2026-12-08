import { CreateOrder } from "../application/uses-case/CreateOrder.js";
import { HttpOrderCatalog } from "../infrastructure/catalog/HttpOrderCatalog.js";
import { PrismaOrderRepository } from "../infrastructure/repositories/PrismaOrderRepository.js";
import { HttpCustomerProfileProvider } from "../infrastructure/profile/HttpCustomerProfileProvider.js";
import { CreateRestaurantTable } from "../application/uses-case/CreateRestaurantTable.js";
import { PrismaRestaurantTableRepository } from "../infrastructure/repositories/PrismaRestaurantTableRepository.js";
import { GetOrders } from "../application/uses-case/GetOrders.js";
import { SocketIoOrderEventPublisher } from "../infrastructure/realtime/SocketIoOrderEventPublisher.js";
import { GetMyOrders } from "../application/uses-case/GetMyOrders.js";
import { ListRestaurantTables } from "../application/uses-case/ListRestaurantTables.js";
import { SetRestaurantTableActive } from "../application/uses-case/SetRestaurantTableActive.js";
import { PrismaTableSessionRepository } from "../infrastructure/repositories/PrismaTableSessionRepository.js";
import { ListOpenTableSessions } from "../application/uses-case/ListOpenTableSessions.js";
import { CloseTableSessionWithCash } from "../application/uses-case/CloseTableSessionWithCash.js";
import { OpenTableSessionFromQr } from "../application/uses-case/OpenTableSessionFromQr.js";
import { SetTableSessionNameFromQr } from "../application/uses-case/SetTableSessionNameFromQr.js";
import { ExpireEmptyTableSessions } from "../application/uses-case/ExpireEmptyTableSessions.js";
import { GetTableSessionOrdersFromQr } from "../application/uses-case/GetTableSessionOrdersFromQr.js";


const orderRepository = new PrismaOrderRepository();
const orderCatalog = new HttpOrderCatalog();
const restaurantTableRepository = new PrismaRestaurantTableRepository();

const orderEventPublisher = new SocketIoOrderEventPublisher();
const tableSessionRepository = new PrismaTableSessionRepository();

export const createOrder = new CreateOrder(
  orderRepository,
  orderCatalog,
  restaurantTableRepository,
  tableSessionRepository,
  orderEventPublisher,
);


export const getOrders = new GetOrders(orderRepository);
export const getMyOrders = new GetMyOrders(orderRepository);

export const createRestaurantTable = new CreateRestaurantTable(restaurantTableRepository);
export const customerProfileProvider = new HttpCustomerProfileProvider();

export const listRestaurantTables =
  new ListRestaurantTables(restaurantTableRepository);

export const setRestaurantTableActive =
  new SetRestaurantTableActive(restaurantTableRepository);

export const listOpenTableSessions =
  new ListOpenTableSessions(tableSessionRepository);

export const closeTableSessionWithCash =
  new CloseTableSessionWithCash(tableSessionRepository);

export const openTableSessionFromQr = new OpenTableSessionFromQr(
  restaurantTableRepository,
  tableSessionRepository,
);

export const setTableSessionNameFromQr = new SetTableSessionNameFromQr(
  restaurantTableRepository,
  tableSessionRepository,
);

export const expireEmptyTableSessions = new ExpireEmptyTableSessions(
  tableSessionRepository,
);

export const getTableSessionOrdersFromQr =
  new GetTableSessionOrdersFromQr(tableSessionRepository);
