import React, { useState } from "react";
import {
  MessageSquare,
  ThumbsUp,
  Share2,
  Bookmark,
  Search,
  Plus,
  MoreHorizontal,
  Award,
  Clock,
  Globe,
  Lock,
  Users,
  TrendingUp,
  ArrowUpRight,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const POSTS = [
  {
    id: "P-001",
    author: "Dr. Sarah Mitchell",
    role: "Senior Cardiologist",
    avatar:
      "https://images.unsplash.com/photo-1559839734-2b71f1536780?w=100&h=100&fit=crop",
    time: "2 hours ago",
    title: "New Protocol for Post-Op Cardiac Care",
    content:
      "We have successfully implemented the HeartSync protocol in our department. Initial results show a 12% reduction in recovery time. Full documentation attached for review.",
    tags: ["Cardiology", "Protocol", "Research"],
    likes: 42,
    comments: 12,
    isVerified: true,
    isBookmarked: true,
  },
  {
    id: "P-002",
    author: "Dr. James Wilson",
    role: "Neurologist",
    avatar:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop",
    time: "5 hours ago",
    title: "AI in Early Epilepsy Detection",
    content:
      "Our latest study on using deep learning for EEG analysis is now live. We are looking for collaborators for a multi-center validation study.",
    tags: ["Neurology", "AI", "Collaboration"],
    likes: 28,
    comments: 8,
    isVerified: true,
    isBookmarked: false,
  },
  {
    id: "P-003",
    author: "Nurse Elena Rodriguez",
    role: "Head Nurse",
    avatar:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
    time: "1 day ago",
    title: "Emergency Response Training - Q3",
    content:
      "The schedule for the Q3 trauma simulation training is now available on the staff portal. Mandatory for all ER staff.",
    tags: ["Training", "Emergency", "Staff"],
    likes: 15,
    comments: 3,
    isVerified: false,
    isBookmarked: false,
  },
];

const TRENDING_TOPICS = [
  { name: "#Telehealth2024", posts: 1240 },
  { name: "#PrecisionMedicine", posts: 850 },
  { name: "#ClinicalAI", posts: 620 },
  { name: "#MentalHealthAwareness", posts: 450 },
];

export function Community() {
  const [activeTab, setActiveTab] = useState("Feed");

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Sidebar: Navigation & Filters */}
      <div className="lg:col-span-3 space-y-6">
        <div className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-4">
          <div className="space-y-1">
            {["Feed", "Knowledge Base", "Groups", "Events", "Saved"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                    activeTab === tab
                      ? "bg-primary text-white shadow-md"
                      : "text-on-surface-variant hover:bg-surface-container-high",
                  )}
                >
                  {tab === "Feed" && <Globe size={18} />}
                  {tab === "Knowledge Base" && <FileText size={18} />}
                  {tab === "Groups" && <Users size={18} />}
                  {tab === "Events" && <Clock size={18} />}
                  {tab === "Saved" && <Bookmark size={18} />}
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-5">
          <h3 className="text-xs font-semi-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4">
            Trending Topics
          </h3>
          <div className="space-y-4">
            {TRENDING_TOPICS.map((topic, i) => (
              <div
                key={i}
                className="flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    {topic.name}
                  </p>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                    {topic.posts} Posts
                  </p>
                </div>
                <TrendingUp
                  className="text-on-surface-variant group-hover:text-primary transition-colors"
                  size={14}
                />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 text-xs font-bold text-primary uppercase tracking-widest hover:underline">
            View All Trends
          </button>
        </div>
      </div>

      {/* Main Feed */}
      <div className="lg:col-span-6 space-y-6">
        {/* Create Post */}
        <div className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-5">
          <div className="flex gap-4">
            <img
              className="w-10 h-10 rounded-xl object-cover"
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop"
              alt="User"
            />
            <div className="flex-grow space-y-3">
              <textarea
                className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant/10 p-3 text-sm focus:ring-2 focus:ring-primary/20 resize-none"
                placeholder="Share a clinical insight or update..."
                rows={2}
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
                    <FileText size={18} />
                  </button>
                  <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
                    <Globe size={18} />
                  </button>
                  <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
                    <Lock size={18} />
                  </button>
                </div>
                <button className="bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2">
                  <Plus size={18} />
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {POSTS.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    className="w-10 h-10 rounded-xl object-cover"
                    src={post.avatar}
                    alt={post.author}
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <h4 className="text-sm font-bold text-on-surface">
                        {post.author}
                      </h4>
                      {post.isVerified && (
                        <CheckCircle2 className="text-primary" size={14} />
                      )}
                    </div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                      {post.role} • {post.time}
                    </p>
                  </div>
                </div>
                <button className="p-1 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-on-surface headline">
                  {post.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {post.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-surface-container-high text-on-surface-variant text-[10px] font-bold rounded-full uppercase tracking-wider"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
                    <ThumbsUp size={18} />
                    <span className="text-xs font-bold">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
                    <MessageSquare size={18} />
                    <span className="text-xs font-bold">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
                <button
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    post.isBookmarked
                      ? "text-primary bg-primary/10"
                      : "text-on-surface-variant hover:bg-surface-container-high",
                  )}
                >
                  <Bookmark
                    size={18}
                    fill={post.isBookmarked ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Sidebar: Suggestions & Stats */}
      <div className="lg:col-span-3 space-y-6">
        <div className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-5">
          <h3 className="text-xs font-semi-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4">
            Suggested Experts
          </h3>
          <div className="space-y-4">
            {[
              {
                name: "Dr. Michael Chen",
                role: "Pediatrician",
                image:
                  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop",
              },
              {
                name: "Dr. Anna Smith",
                role: "Radiologist",
                image:
                  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
              },
            ].map((expert, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    className="w-8 h-8 rounded-lg object-cover"
                    src={expert.image}
                    alt={expert.name}
                  />
                  <div>
                    <p className="text-xs font-bold text-on-surface">
                      {expert.name}
                    </p>
                    <p className="text-[10px] font-medium text-on-surface-variant">
                      {expert.role}
                    </p>
                  </div>
                </div>
                <button className="p-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary to-primary-container rounded-2xl p-5 text-white">
          <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit mb-4">
            <Award size={24} />
          </div>
          <h3 className="text-lg font-bold headline mb-2">
            Clinical Excellence
          </h3>
          <p className="text-xs text-white/80 leading-relaxed mb-4">
            You are in the top 5% of contributors this month. Keep sharing your
            insights!
          </p>
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
            <span>Points: 1,240</span>
            <span className="flex items-center gap-1">
              Level 4 <ArrowUpRight size={10} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
