"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, Edit, Trash2, FileText, MoreHorizontal, DollarSign, Package, TrendingUp, LogOut } from "lucide-react"

interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerCpf: string
  description: string
  location: string
  size: string
  startDate: string
  endDate: string
  price: number
  status: "pending" | "approved" | "in-production" | "installed" | "completed"
  createdAt: string
}

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "operator" | "viewer"
  createdAt: string
}

const statusConfig = {
  pending: { label: "Pendente", color: "bg-yellow-900 text-yellow-100 border border-yellow-800" },
  approved: { label: "Aprovado", color: "bg-blue-900 text-blue-100 border border-blue-800" },
  "in-production": { label: "Em Produção", color: "bg-orange-900 text-orange-100 border border-orange-800" },
  installed: { label: "Instalado", color: "bg-purple-900 text-purple-100 border border-purple-800" },
  completed: { label: "Concluído", color: "bg-green-900 text-green-100 border border-green-800" },
}

const roleConfig = {
  admin: { label: "Administrador", color: "bg-red-900 text-red-100 border border-red-800" },
  operator: { label: "Operador", color: "bg-blue-900 text-blue-100 border border-blue-800" },
  viewer: { label: "Visualizador", color: "bg-gray-700 text-gray-100 border border-gray-600" },
}

export default function OutdoorManagementSystem() {
  const [currentUser, setCurrentUser] = useState<User>({
    id: "USR-001",
    name: "Admin Sistema",
    email: "admin@outdoor.com",
    role: "admin",
    createdAt: "2024-01-01",
  })

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      customerName: "João Silva",
      customerEmail: "joao@email.com",
      customerPhone: "(11) 99999-9999",
      customerCpf: "123.456.789-00",
      description: "Outdoor promocional para lançamento de produto",
      location: "Av. Paulista, 1000",
      size: "9x3m",
      startDate: "2024-01-15",
      endDate: "2024-02-15",
      price: 5000,
      status: "approved",
      createdAt: "2024-01-10",
    },
    {
      id: "ORD-002",
      customerName: "Maria Santos",
      customerEmail: "maria@email.com",
      customerPhone: "(11) 88888-8888",
      customerCpf: "987.654.321-00",
      description: "Campanha publicitária de verão",
      location: "Marginal Tietê, km 15",
      size: "12x4m",
      startDate: "2024-01-20",
      endDate: "2024-03-20",
      price: 8000,
      status: "completed",
      createdAt: "2024-01-12",
    },
    
  ])

  const [users, setUsers] = useState<User[]>([
    {
      id: "USR-001",
      name: "Admin Sistema",
      email: "admin@outdoor.com",
      role: "admin",
      createdAt: "2024-01-01",
    },
    {
      id: "USR-002",
      name: "João Operador",
      email: "joao.op@outdoor.com",
      role: "operator",
      createdAt: "2024-01-05",
    },
    {
      id: "USR-003",
      name: "Maria Visualizadora",
      email: "maria.view@outdoor.com",
      role: "viewer",
      createdAt: "2024-01-08",
    },
  ])

  const [activeTab, setActiveTab] = useState("dashboard")
  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false)
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const totalOrders = orders.length
  const pendingOrders = orders.filter((order) => order.status === "pending").length
  const completedOrders = orders.filter((order) => order.status === "completed").length
  const approvedRevenue = orders
    .filter((order) => order.status === "approved" || order.status === "completed")
    .reduce((sum, order) => sum + order.price, 0)

  const canEdit = () => currentUser.role === "admin" || currentUser.role === "operator"
  const canManageUsers = () => currentUser.role === "admin"
  const canDelete = () => currentUser.role === "admin"

  const handleCreateOrder = (formData: FormData) => {
    const newOrder: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
      customerName: formData.get("customerName") as string,
      customerEmail: formData.get("customerEmail") as string,
      customerPhone: formData.get("customerPhone") as string,
      customerCpf: formData.get("customerCpf") as string,
      description: formData.get("description") as string,
      location: formData.get("location") as string,
      size: formData.get("size") as string,
      startDate: formData.get("startDate") as string,
      endDate: formData.get("endDate") as string,
      price: Number(formData.get("price")),
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    }
    setOrders([...orders, newOrder])
    setIsOrderDialogOpen(false)
  }

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
  }

  const handleDeleteOrder = (orderId: string) => {
    if (canDelete()) {
      setOrders(orders.filter((order) => order.id !== orderId))
    }
  }

  const handleCreateUser = (formData: FormData) => {
    const newUser: User = {
      id: `USR-${String(users.length + 1).padStart(3, "0")}`,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      role: formData.get("role") as User["role"],
      createdAt: new Date().toISOString().split("T")[0],
    }
    setUsers([...users, newUser])
    setIsUserDialogOpen(false)
  }

  const handleDeleteUser = (userId: string) => {
    if (canManageUsers() && userId !== currentUser.id) {
      setUsers(users.filter((user) => user.id !== userId))
    }
  }

  const generateReceipt = (order: Order) => {
    const receiptWindow = window.open("", "_blank")
    if (receiptWindow) {
      receiptWindow.document.write(`
        <html>
          <head>
            <title>Comprovante - ${order.id}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; background: white; color: black; }
              .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
              .info { margin: 10px 0; }
              .total { font-size: 18px; font-weight: bold; margin-top: 20px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>COMPROVANTE DE PEDIDO</h1>
              <p>Sistema de Gerenciamento de Outdoor</p>
            </div>
            <div class="info"><strong>Pedido:</strong> ${order.id}</div>
            <div class="info"><strong>Cliente:</strong> ${order.customerName}</div>
            <div class="info"><strong>CPF:</strong> ${order.customerCpf}</div>
            <div class="info"><strong>Email:</strong> ${order.customerEmail}</div>
            <div class="info"><strong>Telefone:</strong> ${order.customerPhone}</div>
            <div class="info"><strong>Descrição:</strong> ${order.description}</div>
            <div class="info"><strong>Localização:</strong> ${order.location}</div>
            <div class="info"><strong>Tamanho:</strong> ${order.size}</div>
            <div class="info"><strong>Período:</strong> ${order.startDate} até ${order.endDate}</div>
            <div class="info"><strong>Status:</strong> ${statusConfig[order.status].label}</div>
            <div class="total">VALOR TOTAL: R$ ${order.price.toLocaleString("pt-BR")}</div>
            <div style="margin-top: 30px; text-align: center; font-size: 12px;">
              Gerado em: ${new Date().toLocaleString("pt-BR")}
            </div>
          </body>
        </html>
      `)
      receiptWindow.document.close()
      receiptWindow.print()
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-black border-b border-gray-800 px-4 py-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-bold">Sistema de Outdoor</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-300">
              {currentUser.name} ({roleConfig[currentUser.role].label})
            </span>
            <Button
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700 px-4 py-2 sm:px-6">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeTab === "dashboard" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("dashboard")}
            className={activeTab === "dashboard" ? "bg-black text-white" : "text-gray-300 hover:bg-gray-700"}
          >
            Dashboard
          </Button>
          <Button
            variant={activeTab === "orders" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("orders")}
            className={activeTab === "orders" ? "bg-black text-white" : "text-gray-300 hover:bg-gray-700"}
          >
            Pedidos
          </Button>
          {canManageUsers() && (
            <Button
              variant={activeTab === "users" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("users")}
              className={activeTab === "users" ? "bg-black text-white" : "text-gray-300 hover:bg-gray-700"}
            >
              Usuários
            </Button>
          )}
          <Button
            variant={activeTab === "billing" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("billing")}
            className={activeTab === "billing" ? "bg-black text-white" : "text-gray-300 hover:bg-gray-700"}
          >
            Faturamento
          </Button>
        </div>
      </nav>

      <main className="p-4 sm:p-6">
        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Total de Pedidos</CardTitle>
                  <Package className="h-4 w-4 text-gray-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{totalOrders}</div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Pendentes</CardTitle>
                  <TrendingUp className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{pendingOrders}</div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Concluídos</CardTitle>
                  <Package className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{completedOrders}</div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Receita Aprovada</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">R$ {approvedRevenue.toLocaleString("pt-BR")}</div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Pedidos Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.slice(0, 5).map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-700 rounded-lg gap-4"
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-white">{order.customerName}</p>
                        <p className="text-sm text-gray-300">{order.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={statusConfig[order.status].color}>{statusConfig[order.status].label}</Badge>
                        <span className="text-sm font-medium text-white">R$ {order.price.toLocaleString("pt-BR")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-bold text-white">Gerenciamento de Pedidos</h2>
              {canEdit() && (
                <Dialog open={isOrderDialogOpen} onOpenChange={setIsOrderDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-black hover:bg-gray-800 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Novo Pedido
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-white">
                        {editingOrder ? "Editar Pedido" : "Criar Novo Pedido"}
                      </DialogTitle>
                    </DialogHeader>
                    <form action={handleCreateOrder} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="customerName" className="text-gray-300">
                            Nome do Cliente
                          </Label>
                          <Input
                            id="customerName"
                            name="customerName"
                            defaultValue={editingOrder?.customerName}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="customerCpf" className="text-gray-300">
                            CPF
                          </Label>
                          <Input
                            id="customerCpf"
                            name="customerCpf"
                            defaultValue={editingOrder?.customerCpf}
                            placeholder="000.000.000-00"
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="customerEmail" className="text-gray-300">
                            Email
                          </Label>
                          <Input
                            id="customerEmail"
                            name="customerEmail"
                            type="email"
                            defaultValue={editingOrder?.customerEmail}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="customerPhone" className="text-gray-300">
                            Telefone
                          </Label>
                          <Input
                            id="customerPhone"
                            name="customerPhone"
                            defaultValue={editingOrder?.customerPhone}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="description" className="text-gray-300">
                          Descrição
                        </Label>
                        <Textarea
                          id="description"
                          name="description"
                          defaultValue={editingOrder?.description}
                          className="bg-gray-700 border-gray-600 text-white"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="location" className="text-gray-300">
                            Localização
                          </Label>
                          <Input
                            id="location"
                            name="location"
                            defaultValue={editingOrder?.location}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="size" className="text-gray-300">
                            Tamanho
                          </Label>
                          <Input
                            id="size"
                            name="size"
                            defaultValue={editingOrder?.size}
                            placeholder="ex: 9x3m"
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="startDate" className="text-gray-300">
                            Data Início
                          </Label>
                          <Input
                            id="startDate"
                            name="startDate"
                            type="date"
                            defaultValue={editingOrder?.startDate}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="endDate" className="text-gray-300">
                            Data Fim
                          </Label>
                          <Input
                            id="endDate"
                            name="endDate"
                            type="date"
                            defaultValue={editingOrder?.endDate}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="price" className="text-gray-300">
                            Preço (R$)
                          </Label>
                          <Input
                            id="price"
                            name="price"
                            type="number"
                            defaultValue={editingOrder?.price}
                            className="bg-gray-700 border-gray-600 text-white"
                            required
                          />
                        </div>
                      </div>
                      <Button type="submit" className="w-full bg-black hover:bg-gray-700 text-white">
                        {editingOrder ? "Atualizar Pedido" : "Criar Pedido"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-700">
                      <tr>
                        <th className="text-left p-4 text-gray-300 font-medium">Cliente</th>
                        <th className="text-left p-4 text-gray-300 font-medium">CPF</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Descrição</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Status</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Valor</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-t border-gray-700">
                          <td className="p-4">
                            <div>
                              <p className="font-medium text-white">{order.customerName}</p>
                              <p className="text-sm text-gray-400">{order.customerEmail}</p>
                            </div>
                          </td>
                          <td className="p-4 text-gray-300">{order.customerCpf}</td>
                          <td className="p-4 text-gray-300">{order.description}</td>
                          <td className="p-4">
                            {canEdit() ? (
                              <Select
                                value={order.status}
                                onValueChange={(value) => handleUpdateOrderStatus(order.id, value as Order["status"])}
                              >
                                <SelectTrigger className="w-40 bg-gray-700 border-gray-600 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-gray-700 border-gray-600">
                                  {Object.entries(statusConfig).map(([key, config]) => (
                                    <SelectItem key={key} value={key} className="text-white hover:bg-gray-600">
                                      {config.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : (
                              <Badge className={statusConfig[order.status].color}>
                                {statusConfig[order.status].label}
                              </Badge>
                            )}
                          </td>
                          <td className="p-4 text-white font-medium">R$ {order.price.toLocaleString("pt-BR")}</td>
                          <td className="p-4">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-gray-400 hover:text-white hover:bg-gray-700"
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent className="bg-gray-700 border-gray-600">
                                <DropdownMenuItem
                                  onClick={() => generateReceipt(order)}
                                  className="text-white hover:bg-gray-600"
                                >
                                  <FileText className="h-4 w-4 mr-2" />
                                  Gerar Comprovante
                                </DropdownMenuItem>
                                {canEdit() && (
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setEditingOrder(order)
                                      setIsOrderDialogOpen(true)
                                    }}
                                    className="text-white hover:bg-gray-600"
                                  >
                                    <Edit className="h-4 w-4 mr-2" />
                                    Editar
                                  </DropdownMenuItem>
                                )}
                                {canDelete() && (
                                  <DropdownMenuItem
                                    onClick={() => handleDeleteOrder(order.id)}
                                    className="text-red-400 hover:bg-gray-600"
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Excluir
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && canManageUsers() && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-bold text-white">Gerenciamento de Usuários</h2>
              <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-black hover:bg-gray-800 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Novo Usuário
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-800 border-gray-700 text-white">
                  <DialogHeader>
                    <DialogTitle className="text-white">Criar Novo Usuário</DialogTitle>
                  </DialogHeader>
                  <form action={handleCreateUser} className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-300">
                        Nome
                      </Label>
                      <Input id="name" name="name" className="bg-gray-700 border-gray-600 text-white" required />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="role" className="text-gray-300">
                        Função
                      </Label>
                      <Select name="role" required>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                          <SelectValue placeholder="Selecione uma função" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="admin" className="text-white hover:bg-gray-600">
                            Administrador
                          </SelectItem>
                          <SelectItem value="operator" className="text-white hover:bg-gray-600">
                            Operador
                          </SelectItem>
                          <SelectItem value="viewer" className="text-white hover:bg-gray-600">
                            Visualizador
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full bg-black hover:bg-gray-700 text-white">
                      Criar Usuário
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-700">
                      <tr>
                        <th className="text-left p-4 text-gray-300 font-medium">Nome</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Email</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Função</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Criado em</th>
                        <th className="text-left p-4 text-gray-300 font-medium">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-t border-gray-700">
                          <td className="p-4 text-white font-medium">{user.name}</td>
                          <td className="p-4 text-gray-300">{user.email}</td>
                          <td className="p-4">
                            <Badge className={roleConfig[user.role].color}>{roleConfig[user.role].label}</Badge>
                          </td>
                          <td className="p-4 text-gray-300">{user.createdAt}</td>
                          <td className="p-4">
                            {user.id !== currentUser.id && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteUser(user.id)}
                                className="text-red-400 hover:text-red-300 hover:bg-gray-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Billing Tab */}
        {activeTab === "billing" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Faturamento da Empresa</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Receita Total</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">R$ {approvedRevenue.toLocaleString("pt-BR")}</div>
                  <p className="text-xs text-gray-400">Pedidos aprovados e concluídos</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Pedidos Aprovados</CardTitle>
                  <Package className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    {orders.filter((order) => order.status === "approved").length}
                  </div>
                  <p className="text-xs text-gray-400">Aguardando produção</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Pedidos Concluídos</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{completedOrders}</div>
                  <p className="text-xs text-gray-400">Receita confirmada</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">Ticket Médio</CardTitle>
                  <DollarSign className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    R$ {totalOrders > 0 ? Math.round(approvedRevenue / totalOrders).toLocaleString("pt-BR") : "0"}
                  </div>
                  <p className="text-xs text-gray-400">Valor médio por pedido</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Detalhamento por Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(statusConfig).map(([status, config]) => {
                    const statusOrders = orders.filter((order) => order.status === status)
                    const statusRevenue = statusOrders.reduce((sum, order) => sum + order.price, 0)

                    return (
                      <div
                        key={status}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-700 rounded-lg gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <Badge className={config.color}>{config.label}</Badge>
                          <span className="text-gray-300">{statusOrders.length} pedidos</span>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-white">R$ {statusRevenue.toLocaleString("pt-BR")}</p>
                          <p className="text-sm text-gray-400">
                            {totalOrders > 0 ? Math.round((statusOrders.length / totalOrders) * 100) : 0}% do total
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
