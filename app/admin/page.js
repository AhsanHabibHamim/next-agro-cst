"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Users,
  MessageSquare,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  Settings,
  BarChart3,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Ban,
  CheckCircle,
  XCircle,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const adminStats = {
  totalUsers: 2847,
  activeUsers: 1923,
  totalPosts: 1247,
  pendingReports: 23,
  totalAuctions: 456,
  totalRevenue: 125000,
}

const userGrowthData = [
  { month: "Jan", users: 1200, active: 800 },
  { month: "Feb", users: 1450, active: 950 },
  { month: "Mar", users: 1680, active: 1100 },
  { month: "Apr", users: 1920, active: 1280 },
  { month: "May", users: 2180, active: 1450 },
  { month: "Jun", users: 2450, active: 1650 },
  { month: "Jul", users: 2847, active: 1923 },
]

const revenueData = [
  { month: "Jan", revenue: 8500, auctions: 45 },
  { month: "Feb", revenue: 12300, auctions: 62 },
  { month: "Mar", revenue: 15600, auctions: 78 },
  { month: "Apr", revenue: 18900, auctions: 89 },
  { month: "May", revenue: 22100, auctions: 95 },
  { month: "Jun", revenue: 25800, auctions: 108 },
  { month: "Jul", revenue: 28400, auctions: 125 },
]

const userTypeData = [
  { name: "Farmers", value: 1420, color: "#10b981" },
  { name: "Buyers", value: 856, color: "#3b82f6" },
  { name: "Experts", value: 342, color: "#8b5cf6" },
  { name: "Youth", value: 229, color: "#f59e0b" },
]

const users = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "Farmer",
    status: "Active",
    joinDate: "2024-01-15",
    lastActive: "2 hours ago",
    posts: 23,
    auctions: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Expert",
    status: "Active",
    joinDate: "2023-11-20",
    lastActive: "1 day ago",
    posts: 156,
    auctions: 0,
  },
  {
    id: 3,
    name: "Mike Chen",
    email: "mike@example.com",
    role: "Buyer",
    status: "Suspended",
    joinDate: "2024-02-10",
    lastActive: "1 week ago",
    posts: 8,
    auctions: 12,
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    email: "emily@example.com",
    role: "Young Farmer",
    status: "Active",
    joinDate: "2024-03-05",
    lastActive: "5 hours ago",
    posts: 34,
    auctions: 3,
  },
]

const reports = [
  {
    id: 1,
    type: "Spam",
    content: "Inappropriate auction listing with fake images",
    reporter: "John Smith",
    reported: "Mike Chen",
    date: "2024-01-20",
    status: "Pending",
    severity: "Medium",
  },
  {
    id: 2,
    type: "Harassment",
    content: "Offensive comments in community forum",
    reporter: "Sarah Johnson",
    reported: "Alex Thompson",
    date: "2024-01-19",
    status: "Under Review",
    severity: "High",
  },
  {
    id: 3,
    type: "Fraud",
    content: "Suspicious auction activity and fake bids",
    reporter: "Emily Rodriguez",
    reported: "David Kim",
    date: "2024-01-18",
    status: "Resolved",
    severity: "High",
  },
]

const auctions = [
  {
    id: 1,
    title: "Organic Tomatoes - 500kg",
    seller: "John Smith",
    currentBid: 2500,
    bids: 12,
    endDate: "2024-01-25",
    status: "Active",
    category: "Vegetables",
  },
  {
    id: 2,
    title: "Premium Wheat - 2 tons",
    seller: "Sarah Johnson",
    currentBid: 1800,
    bids: 8,
    endDate: "2024-01-23",
    status: "Active",
    category: "Grains",
  },
  {
    id: 3,
    title: "Fresh Dairy Milk - Daily Supply",
    seller: "Mike Chen",
    currentBid: 0,
    bids: 0,
    endDate: "2024-01-22",
    status: "Suspended",
    category: "Dairy",
  },
]

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUserRole, setSelectedUserRole] = useState("all")
  const [selectedReportStatus, setSelectedReportStatus] = useState("all")

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedUserRole === "all" || user.role === selectedUserRole),
  )

  const filteredReports = reports.filter(
    (report) => selectedReportStatus === "all" || report.status === selectedReportStatus,
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Admin Dashboard</h1>
        <p className="text-xl text-muted-foreground">Manage users, content, and platform analytics</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold text-primary">{adminStats.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold text-primary">{adminStats.activeUsers.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Posts</p>
                <p className="text-2xl font-bold text-primary">{adminStats.totalPosts.toLocaleString()}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Reports</p>
                <p className="text-2xl font-bold text-destructive">{adminStats.pendingReports}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Auctions</p>
                <p className="text-2xl font-bold text-primary">{adminStats.totalAuctions}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Revenue</p>
                <p className="text-2xl font-bold text-primary">${adminStats.totalRevenue.toLocaleString()}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>Total and active users over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="active"
                      stackId="2"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue & Auctions</CardTitle>
                <CardDescription>Monthly revenue and auction count</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="revenue" fill="#10b981" />
                    <Line yAxisId="right" type="monotone" dataKey="auctions" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Distribution</CardTitle>
                <CardDescription>Users by role type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={userTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {userTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Activity</CardTitle>
                <CardDescription>Recent activity metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">New Users Today</p>
                      <p className="text-2xl font-bold text-primary">47</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">Posts Today</p>
                      <p className="text-2xl font-bold text-primary">123</p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">Active Auctions</p>
                      <p className="text-2xl font-bold text-primary">89</p>
                    </div>
                    <ShoppingCart className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-3 py-2 border rounded-md"
              value={selectedUserRole}
              onChange={(e) => setSelectedUserRole(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="Farmer">Farmers</option>
              <option value="Buyer">Buyers</option>
              <option value="Expert">Experts</option>
              <option value="Young Farmer">Young Farmers</option>
            </select>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4 font-medium">User</th>
                      <th className="text-left p-4 font-medium">Role</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Join Date</th>
                      <th className="text-left p-4 font-medium">Activity</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">{user.role}</Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant={user.status === "Active" ? "default" : "destructive"}>{user.status}</Badge>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="text-sm">{user.joinDate}</p>
                            <p className="text-xs text-muted-foreground">Last: {user.lastActive}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-sm">
                            <p>{user.posts} posts</p>
                            <p>{user.auctions} auctions</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Ban className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Content Management</h2>
              <p className="text-muted-foreground">Manage auctions, posts, and user-generated content</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active Auctions</CardTitle>
              <CardDescription>Monitor and manage auction listings</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4 font-medium">Auction</th>
                      <th className="text-left p-4 font-medium">Seller</th>
                      <th className="text-left p-4 font-medium">Current Bid</th>
                      <th className="text-left p-4 font-medium">Bids</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auctions.map((auction) => (
                      <tr key={auction.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{auction.title}</p>
                            <p className="text-sm text-muted-foreground">{auction.category}</p>
                          </div>
                        </td>
                        <td className="p-4">{auction.seller}</td>
                        <td className="p-4">${auction.currentBid.toLocaleString()}</td>
                        <td className="p-4">{auction.bids}</td>
                        <td className="p-4">
                          <Badge variant={auction.status === "Active" ? "default" : "destructive"}>
                            {auction.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Content Reports</h2>
              <p className="text-muted-foreground">Review and moderate reported content</p>
            </div>
            <select
              className="px-3 py-2 border rounded-md"
              value={selectedReportStatus}
              onChange={(e) => setSelectedReportStatus(e.target.value)}
            >
              <option value="all">All Reports</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{report.type}</Badge>
                        <Badge
                          variant={
                            report.severity === "High"
                              ? "destructive"
                              : report.severity === "Medium"
                                ? "secondary"
                                : "default"
                          }
                        >
                          {report.severity}
                        </Badge>
                        <Badge
                          variant={
                            report.status === "Pending"
                              ? "secondary"
                              : report.status === "Under Review"
                                ? "default"
                                : "outline"
                          }
                        >
                          {report.status}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{report.content}</p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="font-medium">Reporter</p>
                          <p className="text-muted-foreground">{report.reporter}</p>
                        </div>
                        <div>
                          <p className="font-medium">Reported User</p>
                          <p className="text-muted-foreground">{report.reported}</p>
                        </div>
                        <div>
                          <p className="font-medium">Date</p>
                          <p className="text-muted-foreground">{report.date}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="default">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Resolve
                      </Button>
                      <Button size="sm" variant="destructive">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>Configure platform-wide settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Platform Name</label>
                  <Input defaultValue="NextAgroHub" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Support Email</label>
                  <Input defaultValue="support@nextagrohub.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Auction Duration (days)</label>
                  <Input type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Commission Rate (%)</label>
                  <Input type="number" defaultValue="5" />
                </div>
                <Button>Save Settings</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage security and moderation settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-moderate content</p>
                    <p className="text-sm text-muted-foreground">Automatically flag suspicious content</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enabled
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email verification required</p>
                    <p className="text-sm text-muted-foreground">Require email verification for new users</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enabled
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Two-factor authentication</p>
                    <p className="text-sm text-muted-foreground">Enable 2FA for admin accounts</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Disabled
                  </Button>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max login attempts</label>
                  <Input type="number" defaultValue="5" />
                </div>
                <Button>Update Security</Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>System Maintenance</CardTitle>
              <CardDescription>System maintenance and backup options</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Backup Database
                </Button>
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Clear Cache
                </Button>
                <Button variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Generate Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
