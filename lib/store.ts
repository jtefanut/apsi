'use client'

import { create } from 'zustand'

export type Role = 'admin' | 'comercial' | 'financiar' | 'tehnic'

export interface User {
  id: number
  name: string
  email: string
  role: Role
  avatar?: string
}

export interface Client {
  id: number
  name: string
  company?: string
  email: string
  phone?: string
  address?: string
  city?: string
  country?: string
  taxId?: string
  type: 'persoana_fizica' | 'persoana_juridica'
  status: 'activ' | 'inactiv'
  createdAt: string
  totalSpent: number
}

export interface Product {
  id: number
  name: string
  category: 'hosting' | 'vps' | 'domeniu' | 'email' | 'suport' | 'administrate'
  description: string
  price: number
  billingPeriod: 'lunar' | 'anual'
  features: string[]
  isActive: boolean
  cpuCores?: number
  ramMb?: number
  storageGb?: number
}

export interface Order {
  id: number
  orderNumber: string
  clientId: number
  clientName: string
  productId: number
  productName: string
  status: 'pending' | 'confirmed' | 'processing' | 'completed' | 'cancelled'
  subtotal: number
  tax: number
  total: number
  currency: 'RON'
  createdAt: string
  confirmedAt?: string
  confirmedBy?: string
}

export interface Invoice {
  id: number
  invoiceNumber: string
  clientId: number
  clientName: string
  orderId?: number
  subtotal: number
  tax: number
  total: number
  currency: 'RON'
  status: 'unpaid' | 'paid' | 'overdue' | 'cancelled'
  dueAt: string
  paidAt?: string
  createdAt: string
}

export interface Payment {
  id: number
  invoiceId: number
  invoiceNumber: string
  clientName: string
  amount: number
  method: 'transfer' | 'card' | 'cash' | 'online'
  status: 'pending' | 'completed' | 'failed'
  paidAt: string
}

export interface SupportTicket {
  id: number
  ticketNumber: string
  clientId: number
  clientName: string
  subject: string
  category: 'general' | 'billing' | 'technical' | 'sales'
  priority: 'low' | 'normal' | 'high' | 'urgent'
  status: 'open' | 'in_progress' | 'waiting_client' | 'resolved' | 'closed'
  createdAt: string
  updatedAt: string
}

export interface Service {
  id: number
  serviceNumber: string
  clientId: number
  clientName: string
  productId: number
  productName: string
  type: 'hosting' | 'vps' | 'domeniu' | 'email'
  status: 'pending' | 'active' | 'suspended' | 'expired'
  cpuCores?: number
  ramMb?: number
  storageGb?: number
  hostname?: string
  ipAddress?: string
  startsAt: string
  renewsAt: string
  expiresAt: string
  createdAt: string
}

export interface Supplier {
  id: number
  name: string
  serviceType: string
  contactEmail?: string
  monthlyCost: number
  status: 'active' | 'inactive'
  createdAt: string
}

export interface AuditLog {
  id: number
  userId: number
  userName: string
  action: string
  entityType: string
  entityId?: number
  ipAddress: string
  createdAt: string
}

interface Store {
  user: User | null
  clients: Client[]
  products: Product[]
  orders: Order[]
  invoices: Invoice[]
  payments: Payment[]
  tickets: SupportTicket[]
  services: Service[]
  suppliers: Supplier[]
  auditLogs: AuditLog[]
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'totalSpent'>) => void
  addProduct: (product: Omit<Product, 'id'>) => void
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => void
  addInvoice: (invoice: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt'>) => void
  addTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt'>) => void
  addService: (service: Omit<Service, 'id' | 'serviceNumber' | 'createdAt'>) => void
  confirmOrder: (id: number, userId: number) => void
  provisionService: (orderId: number) => void
}

const now = new Date().toISOString()

const DEMO_USER: User = {
  id: 1,
  name: 'Administrator EHMS',
  email: 'admin@eloquence.local',
  role: 'admin',
}

const DEMO_CLIENTS: Client[] = [
  {
    id: 1,
    name: 'Ion Popescu',
    company: 'SC Popescu SRL',
    email: 'ion@popescu.ro',
    phone: '+40722123456',
    address: 'Str. Victoriei 12',
    city: 'București',
    country: 'RO',
    taxId: 'RO12345678',
    type: 'persoana_juridica',
    status: 'activ',
    createdAt: '2026-01-15T10:00:00Z',
    totalSpent: 1250,
  },
  {
    id: 2,
    name: 'Maria Ionescu',
    email: 'maria@mail.ro',
    phone: '+40733456789',
    city: 'Cluj-Napoca',
    country: 'RO',
    type: 'persoana_fizica',
    status: 'activ',
    createdAt: '2026-02-20T14:30:00Z',
    totalSpent: 450,
  },
  {
    id: 3,
    name: 'TechDev SRL',
    company: 'TechDev SRL',
    email: 'contact@techdev.ro',
    phone: '+40744567890',
    address: 'Bd. Eroilor 45',
    city: 'Timișoara',
    country: 'RO',
    taxId: 'RO87654321',
    type: 'persoana_juridica',
    status: 'activ',
    createdAt: '2026-03-05T09:15:00Z',
    totalSpent: 3200,
  },
]

const DEMO_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Hosting Start',
    category: 'hosting',
    description: 'Ideal pentru site-uri personale și micro-afaceri.',
    price: 19.99,
    billingPeriod: 'lunar',
    features: ['1 GB RAM', '20 GB SSD', '1 domeniu', 'Suport 24/7', 'Backup zilnic'],
    isActive: true,
  },
  {
    id: 2,
    name: 'Hosting Business',
    category: 'hosting',
    description: 'Pentru site-uri de business cu trafic moderat.',
    price: 49.99,
    billingPeriod: 'lunar',
    features: ['4 GB RAM', '100 GB SSD', '5 domenii', 'Suport prioritar', 'Backup zilnic', 'SSL gratuit'],
    isActive: true,
  },
  {
    id: 3,
    name: 'VPS Start',
    category: 'vps',
    description: 'Server privat virtual pentru dezvoltatori.',
    price: 59.99,
    billingPeriod: 'lunar',
    features: ['2 vCPU', '4 GB RAM', '60 GB SSD', '1 IP dedicat', 'Acces root', 'Suport 24/7'],
    isActive: true,
    cpuCores: 2,
    ramMb: 4096,
    storageGb: 60,
  },
  {
    id: 4,
    name: 'VPS Pro',
    category: 'vps',
    description: 'VPS cu resurse crespute pentru aplicații de producție.',
    price: 119.99,
    billingPeriod: 'lunar',
    features: ['4 vCPU', '8 GB RAM', '120 GB SSD', '2 IP dedicat', 'Acces root', 'Backup zilnic', 'Monitoring 24/7'],
    isActive: true,
    cpuCores: 4,
    ramMb: 8192,
    storageGb: 120,
  },
  {
    id: 5,
    name: 'Domeniu .ro',
    category: 'domeniu',
    description: 'Înregistrare domeniu național .ro.',
    price: 45,
    billingPeriod: 'anual',
    features: ['Domeniu .ro', 'Protecție WHOIS', 'DNS management', 'Email forwarding'],
    isActive: true,
  },
  {
    id: 6,
    name: 'Email Business',
    category: 'email',
    description: 'Email profesional pe domeniul propriu.',
    price: 12,
    billingPeriod: 'lunar',
    features: ['10 GB cutie poștală', 'Antispam', 'Antivirus', 'Sincronizare mobile', 'Webmail'],
    isActive: true,
  },
]

const DEMO_ORDERS: Order[] = [
  {
    id: 1,
    orderNumber: 'EHMS-2026-001',
    clientId: 1,
    clientName: 'Ion Popescu',
    productId: 3,
    productName: 'VPS Start',
    status: 'completed',
    subtotal: 59.99,
    tax: 12,
    total: 71.99,
    currency: 'RON',
    createdAt: '2026-03-10T09:00:00Z',
    confirmedAt: '2026-03-10T10:30:00Z',
    confirmedBy: 'Administrator EHMS',
  },
  {
    id: 2,
    orderNumber: 'EHMS-2026-002',
    clientId: 2,
    clientName: 'Maria Ionescu',
    productId: 1,
    productName: 'Hosting Start',
    status: 'confirmed',
    subtotal: 19.99,
    tax: 4,
    total: 23.99,
    currency: 'RON',
    createdAt: '2026-03-12T11:00:00Z',
    confirmedAt: '2026-03-12T12:00:00Z',
    confirmedBy: 'Administrator EHMS',
  },
  {
    id: 3,
    orderNumber: 'EHMS-2026-003',
    clientId: 3,
    clientName: 'TechDev SRL',
    productId: 4,
    productName: 'VPS Pro',
    status: 'pending',
    subtotal: 119.99,
    tax: 24,
    total: 143.99,
    currency: 'RON',
    createdAt: '2026-03-14T16:45:00Z',
  },
]

const DEMO_INVOICES: Invoice[] = [
  {
    id: 1,
    invoiceNumber: 'F-2026-001',
    clientId: 1,
    clientName: 'Ion Popescu',
    orderId: 1,
    subtotal: 59.99,
    tax: 12,
    total: 71.99,
    currency: 'RON',
    status: 'paid',
    dueAt: '2026-03-20T00:00:00Z',
    paidAt: '2026-03-15T08:00:00Z',
    createdAt: '2026-03-10T09:00:00Z',
  },
  {
    id: 2,
    invoiceNumber: 'F-2026-002',
    clientId: 2,
    clientName: 'Maria Ionescu',
    orderId: 2,
    subtotal: 19.99,
    tax: 4,
    total: 23.99,
    currency: 'RON',
    status: 'unpaid',
    dueAt: '2026-03-22T00:00:00Z',
    createdAt: '2026-03-12T11:00:00Z',
  },
  {
    id: 3,
    invoiceNumber: 'F-2026-003',
    clientId: 3,
    clientName: 'TechDev SRL',
    orderId: 3,
    subtotal: 119.99,
    tax: 24,
    total: 143.99,
    currency: 'RON',
    status: 'unpaid',
    dueAt: '2026-03-24T00:00:00Z',
    createdAt: '2026-03-14T16:45:00Z',
  },
]

const DEMO_PAYMENTS: Payment[] = [
  {
    id: 1,
    invoiceId: 1,
    invoiceNumber: 'F-2026-001',
    clientName: 'Ion Popescu',
    amount: 71.99,
    method: 'online',
    status: 'completed',
    paidAt: '2026-03-15T08:00:00Z',
  },
]

const DEMO_TICKETS: SupportTicket[] = [
  {
    id: 1,
    ticketNumber: 'TK-2026-001',
    clientId: 1,
    clientName: 'Ion Popescu',
    subject: 'Acces nefuncțional la panoul de control',
    category: 'technical',
    priority: 'high',
    status: 'in_progress',
    createdAt: '2026-03-13T10:00:00Z',
    updatedAt: '2026-03-13T11:30:00Z',
  },
  {
    id: 2,
    ticketNumber: 'TK-2026-002',
    clientId: 2,
    clientName: 'Maria Ionescu',
    subject: 'Factura nu a fost primită',
    category: 'billing',
    priority: 'normal',
    status: 'open',
    createdAt: '2026-03-14T09:00:00Z',
    updatedAt: '2026-03-14T09:00:00Z',
  },
]

const DEMO_SERVICES: Service[] = [
  {
    id: 1,
    serviceNumber: 'SRV-2026-001',
    clientId: 1,
    clientName: 'Ion Popescu',
    productId: 3,
    productName: 'VPS Start',
    type: 'vps',
    status: 'active',
    cpuCores: 2,
    ramMb: 4096,
    storageGb: 60,
    hostname: 'vps-001.eloquence.local',
    ipAddress: '185.200.10.15',
    startsAt: '2026-03-10T09:00:00Z',
    renewsAt: '2026-04-10T00:00:00Z',
    expiresAt: '2026-04-10T00:00:00Z',
    createdAt: '2026-03-10T09:00:00Z',
  },
  {
    id: 2,
    serviceNumber: 'SRV-2026-002',
    clientId: 2,
    clientName: 'Maria Ionescu',
    productId: 1,
    productName: 'Hosting Start',
    type: 'hosting',
    status: 'active',
    startsAt: '2026-03-12T11:00:00Z',
    renewsAt: '2026-04-12T00:00:00Z',
    expiresAt: '2026-04-12T00:00:00Z',
    createdAt: '2026-03-12T11:00:00Z',
  },
]

const DEMO_SUPPLIERS: Supplier[] = [
  {
    id: 1,
    name: 'OVHcloud',
    serviceType: 'Infrastructure',
    contactEmail: 'sales@ovh.com',
    monthlyCost: 1200,
    status: 'active',
    createdAt: '2026-01-10T00:00:00Z',
  },
  {
    id: 2,
    name: 'Hetzner',
    serviceType: 'VPS / Dedicated',
    contactEmail: 'support@hetzner.com',
    monthlyCost: 850,
    status: 'active',
    createdAt: '2026-01-10T00:00:00Z',
  },
]

const DEMO_AUDIT_LOGS: AuditLog[] = [
  {
    id: 1,
    userId: 1,
    userName: 'Administrator EHMS',
    action: 'Client creat',
    entityType: 'client',
    entityId: 1,
    ipAddress: '192.168.1.10',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 2,
    userId: 1,
    userName: 'Administrator EHMS',
    action: 'Comandă confirmată',
    entityType: 'order',
    entityId: 1,
    ipAddress: '192.168.1.10',
    createdAt: '2026-03-10T10:30:00Z',
  },
]

export const useStore = create<Store>((set) => ({
  user: null,
  clients: [...DEMO_CLIENTS],
  products: [...DEMO_PRODUCTS],
  orders: [...DEMO_ORDERS],
  invoices: [...DEMO_INVOICES],
  payments: [...DEMO_PAYMENTS],
  tickets: [...DEMO_TICKETS],
  services: [...DEMO_SERVICES],
  suppliers: [...DEMO_SUPPLIERS],
  auditLogs: [...DEMO_AUDIT_LOGS],
  isAuthenticated: false,

  login: (email, password) => {
    if (email === 'admin@eloquence.local' && password === 'admin123') {
      set({ user: DEMO_USER, isAuthenticated: true })
      return true
    }
    return false
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },

  addClient: (client) =>
    set((state) => {
      const newClient: Client = {
        ...client,
        id: state.clients.length + 1,
        createdAt: now,
        totalSpent: 0,
      }
      return { clients: [...state.clients, newClient] }
    }),

  addProduct: (product) =>
    set((state) => {
      const newProduct: Product = { ...product, id: state.products.length + 1 }
      return { products: [...state.products, newProduct] }
    }),

  addOrder: (order) =>
    set((state) => {
      const newOrder: Order = {
        ...order,
        id: state.orders.length + 1,
        orderNumber: `EHMS-2026-${String(state.orders.length + 1).padStart(3, '0')}`,
        createdAt: now,
      }
      return { orders: [newOrder, ...state.orders] }
    }),

  addInvoice: (invoice) =>
    set((state) => {
      const newInvoice: Invoice = {
        ...invoice,
        id: state.invoices.length + 1,
        invoiceNumber: `F-2026-${String(state.invoices.length + 1).padStart(3, '0')}`,
        createdAt: now,
      }
      return { invoices: [newInvoice, ...state.invoices] }
    }),

  addTicket: (ticket) =>
    set((state) => {
      const newTicket: SupportTicket = {
        ...ticket,
        id: state.tickets.length + 1,
        ticketNumber: `TK-2026-${String(state.tickets.length + 1).padStart(3, '0')}`,
        createdAt: now,
        updatedAt: now,
      }
      return { tickets: [newTicket, ...state.tickets] }
    }),

  addService: (service) =>
    set((state) => {
      const newService: Service = {
        ...service,
        id: state.services.length + 1,
        serviceNumber: `SRV-2026-${String(state.services.length + 1).padStart(3, '0')}`,
        createdAt: now,
      }
      return { services: [newService, ...state.services] }
    }),

  confirmOrder: (id, userId) =>
    set((state) => {
      const order = state.orders.find((o) => o.id === id)
      const user = state.clients.find((c) => c.id === userId)
      if (!order || order.status !== 'pending') return state
      return {
        orders: state.orders.map((o) =>
          o.id === id
            ? { ...o, status: 'confirmed', confirmedAt: now, confirmedBy: 'Administrator EHMS' }
            : o
        ),
        auditLogs: [
          ...state.auditLogs,
          {
            id: state.auditLogs.length + 1,
            userId,
            userName: 'Administrator EHMS',
            action: 'Comandă confirmată',
            entityType: 'order',
            entityId: id,
            ipAddress: '192.168.1.10',
            createdAt: now,
          },
        ],
      }
    }),

  provisionService: (orderId) =>
    set((state) => {
      const order = state.orders.find((o) => o.id === orderId)
      if (!order || order.status !== 'confirmed') return state
      const newService: Service = {
        id: state.services.length + 1,
        serviceNumber: `SRV-2026-${String(state.services.length + 1).padStart(3, '0')}`,
        clientId: order.clientId,
        clientName: order.clientName,
        productId: order.productId,
        productName: order.productName,
        type: order.productName.includes('VPS') ? 'vps' : 'hosting',
        status: 'active',
        cpuCores: order.productName.includes('Start') ? 2 : 4,
        ramMb: order.productName.includes('Start') ? 4096 : 8192,
        storageGb: order.productName.includes('Start') ? 60 : 120,
        hostname: `srv-${orderId}.eloquence.local`,
        ipAddress: `185.200.10.${10 + orderId}`,
        startsAt: now,
        renewsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: now,
      }
      return {
        services: [newService, ...state.services],
        orders: state.orders.map((o) =>
          o.id === orderId ? { ...o, status: 'completed' } : o
        ),
        auditLogs: [
          ...state.auditLogs,
          {
            id: state.auditLogs.length + 1,
            userId: 1,
            userName: 'Administrator EHMS',
            action: 'Serviciu provisionat',
            entityType: 'service',
            entityId: newService.id,
            ipAddress: '192.168.1.10',
            createdAt: now,
          },
        ],
      }
    }),
}))
