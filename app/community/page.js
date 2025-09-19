"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  MessageSquare,
  Users,
  Search,
  Plus,
  ThumbsUp,
  MessageCircle,
  Eye,
  Clock,
  Star,
  Award,
  BookOpen,
  HelpCircle,
} from "lucide-react"

const forumStats = {
  totalPosts: 1247,
  activeUsers: 342,
  expertsOnline: 28,
  questionsAnswered: 892,
}

const categories = [
  { id: 1, name: "Crop Management", posts: 234, color: "bg-green-100 text-green-800" },
  { id: 2, name: "Livestock Care", posts: 189, color: "bg-blue-100 text-blue-800" },
  { id: 3, name: "Market Insights", posts: 156, color: "bg-purple-100 text-purple-800" },
  { id: 4, name: "Technology", posts: 143, color: "bg-orange-100 text-orange-800" },
  { id: 5, name: "Sustainable Farming", posts: 128, color: "bg-emerald-100 text-emerald-800" },
  { id: 6, name: "Business & Finance", posts: 97, color: "bg-indigo-100 text-indigo-800" },
]

const discussions = [
  {
    id: 1,
    title: "Best practices for organic tomato cultivation in greenhouse",
    author: "Sarah Johnson",
    authorRole: "Expert",
    category: "Crop Management",
    replies: 23,
    views: 456,
    likes: 34,
    lastActivity: "2 hours ago",
    isAnswered: true,
    isPinned: true,
  },
  {
    id: 2,
    title: "How to prevent common diseases in dairy cattle?",
    author: "Mike Chen",
    authorRole: "Farmer",
    category: "Livestock Care",
    replies: 18,
    views: 289,
    likes: 27,
    lastActivity: "4 hours ago",
    isAnswered: true,
    isPinned: false,
  },
  {
    id: 3,
    title: "Market trends for wheat prices in Q1 2024",
    author: "Dr. Emily Rodriguez",
    authorRole: "Expert",
    category: "Market Insights",
    replies: 31,
    views: 678,
    likes: 45,
    lastActivity: "6 hours ago",
    isAnswered: false,
    isPinned: false,
  },
  {
    id: 4,
    title: "IoT sensors for soil moisture monitoring - recommendations?",
    author: "Alex Thompson",
    authorRole: "Young Farmer",
    category: "Technology",
    replies: 15,
    views: 234,
    likes: 19,
    lastActivity: "8 hours ago",
    isAnswered: false,
    isPinned: false,
  },
  {
    id: 5,
    title: "Implementing crop rotation for better soil health",
    author: "Maria Santos",
    authorRole: "Farmer",
    category: "Sustainable Farming",
    replies: 27,
    views: 512,
    likes: 38,
    lastActivity: "12 hours ago",
    isAnswered: true,
    isPinned: false,
  },
]

const expertQA = [
  {
    id: 1,
    question: "What's the optimal planting density for corn in clay soil?",
    expert: "Dr. Sarah Johnson",
    expertise: "Crop Science",
    answer:
      "For clay soil, I recommend a planting density of 28,000-30,000 plants per acre. Clay soil retains more moisture but has less aeration, so slightly lower density helps prevent competition for nutrients and reduces disease pressure.",
    likes: 42,
    helpful: 38,
    timestamp: "1 day ago",
  },
  {
    id: 2,
    question: "How to identify and treat mastitis in dairy cows early?",
    expert: "Dr. Michael Rodriguez",
    expertise: "Veterinary Medicine",
    answer:
      "Early signs include changes in milk appearance (clots, watery consistency), udder swelling, and behavioral changes. Use the California Mastitis Test (CMT) for quick screening. Treatment should involve antibiotics prescribed by a vet and improved milking hygiene.",
    likes: 35,
    helpful: 31,
    timestamp: "2 days ago",
  },
  {
    id: 3,
    question: "Best time to harvest soybeans for maximum yield?",
    expert: "Dr. Emily Chen",
    expertise: "Agronomy",
    answer:
      "Harvest when moisture content is 13-15%. Look for yellowing leaves and pods that rattle when shaken. Typically occurs when 95% of pods have reached mature color. Avoid harvesting too early as it reduces yield and quality.",
    likes: 28,
    helpful: 25,
    timestamp: "3 days ago",
  },
]

const knowledgeBase = [
  {
    id: 1,
    title: "Complete Guide to Integrated Pest Management",
    author: "Dr. Sarah Johnson",
    category: "Crop Management",
    readTime: "15 min",
    views: 1234,
    rating: 4.8,
    description: "Comprehensive guide covering IPM strategies for sustainable pest control",
  },
  {
    id: 2,
    title: "Soil Testing and Nutrient Management",
    author: "Dr. Michael Rodriguez",
    category: "Soil Health",
    readTime: "12 min",
    views: 987,
    rating: 4.9,
    description: "Understanding soil tests and creating effective fertilization plans",
  },
  {
    id: 3,
    title: "Modern Irrigation Techniques and Water Conservation",
    author: "Dr. Emily Chen",
    category: "Water Management",
    readTime: "18 min",
    views: 756,
    rating: 4.7,
    description: "Efficient irrigation methods to maximize water use efficiency",
  },
  {
    id: 4,
    title: "Livestock Breeding and Genetics Basics",
    author: "Dr. David Kim",
    category: "Livestock",
    readTime: "20 min",
    views: 654,
    rating: 4.6,
    description: "Fundamentals of animal breeding and genetic improvement programs",
  },
]

export default function CommunityPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showNewPostModal, setShowNewPostModal] = useState(false)

  const filteredDiscussions = discussions.filter(
    (discussion) =>
      discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === "all" || discussion.category === selectedCategory),
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Community Forum</h1>
        <p className="text-xl text-muted-foreground">
          Connect with farmers, experts, and agricultural enthusiasts worldwide
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Posts</p>
                <p className="text-2xl font-bold text-primary">{forumStats.totalPosts.toLocaleString()}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold text-primary">{forumStats.activeUsers}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Experts Online</p>
                <p className="text-2xl font-bold text-primary">{forumStats.expertsOnline}</p>
              </div>
              <Award className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Questions Answered</p>
                <p className="text-2xl font-bold text-primary">{forumStats.questionsAnswered}</p>
              </div>
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="discussions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="expert-qa">Expert Q&A</TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search discussions..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-3 py-2 border rounded-md"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <Button onClick={() => setShowNewPostModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Button>
          </div>

          <div className="space-y-4">
            {filteredDiscussions.map((discussion) => (
              <Card key={discussion.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {discussion.isPinned && <Badge variant="secondary">Pinned</Badge>}
                        {discussion.isAnswered && <Badge variant="default">Answered</Badge>}
                        <Badge variant="outline">{discussion.category}</Badge>
                      </div>

                      <h3 className="text-lg font-semibold text-foreground mb-2 hover:text-primary cursor-pointer">
                        {discussion.title}
                      </h3>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{discussion.author}</span>
                          <Badge variant="outline" className="text-xs">
                            {discussion.authorRole}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{discussion.lastActivity}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          <span>{discussion.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{discussion.views} views</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{discussion.likes} likes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="expert-qa" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Expert Q&A</h2>
              <p className="text-muted-foreground">Get answers from verified agricultural experts</p>
            </div>
            <Button>
              <HelpCircle className="h-4 w-4 mr-2" />
              Ask Expert
            </Button>
          </div>

          <div className="space-y-6">
            {expertQA.map((qa) => (
              <Card key={qa.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-foreground mb-2">{qa.question}</CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="font-medium">{qa.expert}</span>
                        </div>
                        <Badge variant="outline">{qa.expertise}</Badge>
                        <span className="text-sm text-muted-foreground">{qa.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{qa.answer}</p>

                    <div className="flex items-center gap-6 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {qa.likes}
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{qa.helpful} found this helpful</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="knowledge" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Knowledge Base</h2>
              <p className="text-muted-foreground">Comprehensive guides and resources from experts</p>
            </div>
            <Button>
              <BookOpen className="h-4 w-4 mr-2" />
              Contribute Article
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {knowledgeBase.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg hover:text-primary cursor-pointer">{article.title}</CardTitle>
                      <CardDescription className="mt-2">{article.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                          <span>{article.views} views</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{article.rating}</span>
                        </div>
                      </div>
                      <Badge variant="outline">{article.category}</Badge>
                    </div>

                    <Button className="w-full">Read Article</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">Discussion Categories</h2>
            <p className="text-muted-foreground">Browse discussions by topic</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-primary">{category.posts}</p>
                    <p className="text-sm text-muted-foreground">discussions</p>
                  </div>
                  <Badge className={`mt-4 ${category.color}`}>{category.name}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Create New Discussion</CardTitle>
              <CardDescription>Share your question or start a discussion with the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <Input placeholder="Enter discussion title..." />
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <select className="w-full px-3 py-2 border rounded-md">
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Describe your question or topic in detail..." rows={6} />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setShowNewPostModal(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowNewPostModal(false)}>Post Discussion</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
