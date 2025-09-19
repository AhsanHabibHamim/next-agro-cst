"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Users,
  BookOpen,
  DollarSign,
  Trophy,
  Search,
  Calendar,
  MapPin,
  Star,
  Clock,
  TrendingUp,
  Award,
  Target,
  Lightbulb,
} from "lucide-react"

const mentorshipPrograms = [
  {
    id: 1,
    title: "Sustainable Farming Mentorship",
    mentor: "Dr. Sarah Johnson",
    expertise: "Organic Farming",
    rating: 4.9,
    students: 45,
    duration: "6 months",
    location: "Online + Field Visits",
    description: "Learn sustainable farming practices from industry experts",
    image: "/mentor-sarah.jpg",
    status: "Open",
  },
  {
    id: 2,
    title: "Agribusiness Startup Program",
    mentor: "Michael Chen",
    expertise: "Business Development",
    rating: 4.8,
    students: 32,
    duration: "4 months",
    location: "Hybrid",
    description: "Transform your agricultural ideas into profitable businesses",
    image: "/mentor-michael.jpg",
    status: "Open",
  },
  {
    id: 3,
    title: "Modern Livestock Management",
    mentor: "Dr. Emily Rodriguez",
    expertise: "Animal Husbandry",
    rating: 4.9,
    students: 28,
    duration: "5 months",
    location: "On-site",
    description: "Master modern livestock management techniques",
    image: "/mentor-emily.jpg",
    status: "Waitlist",
  },
]

const trainingResources = [
  {
    id: 1,
    title: "Introduction to Precision Agriculture",
    type: "Video Course",
    duration: "8 hours",
    level: "Beginner",
    enrolled: 234,
    rating: 4.7,
    price: "Free",
    thumbnail: "/course-precision-ag.jpg",
  },
  {
    id: 2,
    title: "Soil Health Management",
    type: "Interactive Workshop",
    duration: "12 hours",
    level: "Intermediate",
    enrolled: 156,
    rating: 4.8,
    price: "$49",
    thumbnail: "/course-soil-health.jpg",
  },
  {
    id: 3,
    title: "Agricultural Marketing Strategies",
    type: "Live Webinar Series",
    duration: "6 weeks",
    level: "Advanced",
    enrolled: 89,
    rating: 4.9,
    price: "$99",
    thumbnail: "/course-marketing.jpg",
  },
  {
    id: 4,
    title: "Greenhouse Management Basics",
    type: "Hands-on Training",
    duration: "16 hours",
    level: "Beginner",
    enrolled: 178,
    rating: 4.6,
    price: "$75",
    thumbnail: "/course-greenhouse.jpg",
  },
]

const fundingOpportunities = [
  {
    id: 1,
    title: "Young Farmer Startup Grant",
    amount: "$25,000",
    deadline: "2024-03-15",
    applicants: 45,
    maxApplicants: 100,
    type: "Grant",
    eligibility: "18-35 years, Agricultural background",
    description: "Support for young entrepreneurs starting agricultural ventures",
  },
  {
    id: 2,
    title: "Sustainable Agriculture Innovation Fund",
    amount: "$50,000",
    deadline: "2024-04-20",
    applicants: 23,
    maxApplicants: 50,
    type: "Investment",
    eligibility: "Innovative sustainable farming projects",
    description: "Funding for innovative sustainable farming technologies",
  },
  {
    id: 3,
    title: "Rural Development Microfinance",
    amount: "$10,000",
    deadline: "2024-02-28",
    applicants: 67,
    maxApplicants: 200,
    type: "Loan",
    eligibility: "Rural youth, 21-40 years",
    description: "Low-interest loans for rural agricultural development",
  },
]

const successStories = [
  {
    id: 1,
    name: "Alex Thompson",
    age: 26,
    business: "GreenTech Farms",
    story: "Started with a $15,000 grant and now runs a successful hydroponic farm supplying local restaurants",
    revenue: "$150,000/year",
    employees: 8,
    image: "/success-alex.jpg",
    achievement: "Best Young Entrepreneur 2023",
  },
  {
    id: 2,
    name: "Maria Santos",
    age: 29,
    business: "Organic Valley Co-op",
    story: "Built a cooperative of 25 organic farmers, creating a sustainable supply chain for organic produce",
    revenue: "$300,000/year",
    employees: 15,
    image: "/success-maria.jpg",
    achievement: "Sustainability Award Winner",
  },
  {
    id: 3,
    name: "David Kim",
    age: 24,
    business: "Smart Livestock Solutions",
    story: "Developed IoT solutions for livestock monitoring, now serving 200+ farms across the region",
    revenue: "$200,000/year",
    employees: 12,
    image: "/success-david.jpg",
    achievement: "Innovation Excellence Award",
  },
]

export default function YouthPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("all")

  const filteredResources = trainingResources.filter(
    (resource) =>
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedLevel === "all" || resource.level.toLowerCase() === selectedLevel),
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Youth Agripreneur Support</h1>
        <p className="text-xl text-muted-foreground">
          Empowering the next generation of agricultural leaders through mentorship, training, and funding opportunities
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Mentors</p>
                <p className="text-2xl font-bold text-primary">48</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Training Courses</p>
                <p className="text-2xl font-bold text-primary">156</p>
              </div>
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Funding Available</p>
                <p className="text-2xl font-bold text-primary">$2.5M</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Stories</p>
                <p className="text-2xl font-bold text-primary">234</p>
              </div>
              <Trophy className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="mentorship" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="mentorship">Mentorship</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="funding">Funding</TabsTrigger>
          <TabsTrigger value="success">Success Stories</TabsTrigger>
        </TabsList>

        <TabsContent value="mentorship" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search mentorship programs..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button>Apply as Mentor</Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {mentorshipPrograms.map((program) => (
              <Card key={program.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{program.title}</CardTitle>
                      <CardDescription className="mt-1">by {program.mentor}</CardDescription>
                    </div>
                    <Badge variant={program.status === "Open" ? "default" : "secondary"}>{program.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{program.description}</p>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{program.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{program.students} students</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{program.location}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Badge variant="outline">{program.expertise}</Badge>
                    </div>

                    <Button className="w-full" disabled={program.status === "Waitlist"}>
                      {program.status === "Open" ? "Apply Now" : "Join Waitlist"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="training" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search training resources..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-3 py-2 border rounded-md"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>{resource.type}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{resource.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{resource.enrolled} enrolled</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <span>{resource.level}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{resource.type}</Badge>
                      <span className="font-semibold text-primary">{resource.price}</span>
                    </div>

                    <Button className="w-full">{resource.price === "Free" ? "Start Learning" : "Enroll Now"}</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="funding" className="space-y-6">
          <div className="mb-6">
            <Button>Submit Funding Application</Button>
          </div>

          <div className="space-y-6">
            {fundingOpportunities.map((opportunity) => (
              <Card key={opportunity.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                      <CardDescription className="mt-2">{opportunity.description}</CardDescription>
                    </div>
                    <Badge variant="outline" className="text-lg font-semibold">
                      {opportunity.amount}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Type</p>
                        <Badge>{opportunity.type}</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Deadline</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(opportunity.deadline).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Applications</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${(opportunity.applicants / opportunity.maxApplicants) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm">
                            {opportunity.applicants}/{opportunity.maxApplicants}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Eligibility</p>
                        <p className="text-sm">{opportunity.eligibility}</p>
                      </div>
                    </div>

                    <div className="flex items-end">
                      <Button className="w-full">Apply Now</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="success" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {successStories.map((story) => (
              <Card key={story.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                      <Users className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{story.name}</CardTitle>
                      <CardDescription>
                        Age {story.age} • {story.business}
                      </CardDescription>
                      <Badge variant="outline" className="mt-2">
                        <Award className="h-3 w-3 mr-1" />
                        {story.achievement}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">{story.story}</p>

                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-primary">
                          <TrendingUp className="h-4 w-4" />
                          <span className="font-semibold">{story.revenue}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Annual Revenue</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-primary">
                          <Users className="h-4 w-4" />
                          <span className="font-semibold">{story.employees}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Employees</p>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Read Full Story
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
