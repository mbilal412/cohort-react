import Card from './components/Card.jsx'
const App = () => {

  const users = [
    {
      id: 1,
      coverImg: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=1",
      fullName: "Sarah Anderson",
      desc: "Product Designer focused on simplicity and usability",
      likeCount: "72.9K",
      postsCount: 828,
      viewsCount: "342.9K"
    },
    {
      id: 2,
      coverImg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=12",
      fullName: "Michael Chen",
      desc: "Full Stack Developer building scalable web applications",
      likeCount: "45.2K",
      postsCount: 654,
      viewsCount: "198.5K"
    },
    {
      id: 3,
      coverImg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=25",
      fullName: "Emma Rodriguez",
      desc: "UX Researcher passionate about human-centered design",
      likeCount: "89.1K",
      postsCount: 1247,
      viewsCount: "456.3K"
    },
    {
      id: 4,
      coverImg: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=33",
      fullName: "James Wilson",
      desc: "Frontend Developer specializing in React and TypeScript",
      likeCount: "56.7K",
      postsCount: 892,
      viewsCount: "267.8K"
    },
    {
      id: 5,
      coverImg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=41",
      fullName: "Olivia Martinez",
      desc: "UI Designer creating beautiful and intuitive interfaces",
      likeCount: "103.4K",
      postsCount: 1534,
      viewsCount: "589.2K"
    },
    {
      id: 6,
      coverImg: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=52",
      fullName: "Daniel Kim",
      desc: "Backend Developer expert in Node.js and microservices",
      likeCount: "38.9K",
      postsCount: 567,
      viewsCount: "145.6K"
    },
    {
      id: 7,
      coverImg: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=64",
      fullName: "Sophia Patel",
      desc: "Mobile Developer crafting seamless iOS experiences",
      likeCount: "67.3K",
      postsCount: 945,
      viewsCount: "312.7K"
    },
    {
      id: 8,
      coverImg: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=68",
      fullName: "Lucas Thompson",
      desc: "DevOps Engineer automating infrastructure and deployments",
      likeCount: "42.1K",
      postsCount: 723,
      viewsCount: "187.4K"
    },
    {
      id: 9,
      coverImg: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=47",
      fullName: "Ava Johnson",
      desc: "Brand Designer telling stories through visual identity",
      likeCount: "94.8K",
      postsCount: 1389,
      viewsCount: "478.9K"
    },
    {
      id: 10,
      coverImg: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&h=300&fit=crop",
      profileImg: "https://i.pravatar.cc/150?img=59",
      fullName: "Ethan Brown",
      desc: "Data Scientist transforming data into actionable insights",
      likeCount: "51.6K",
      postsCount: 812,
      viewsCount: "234.5K"
    }
  ];
  return (
    <div className="all-cards flex gap-5 flex-wrap">
      {users.map((user) => {
        return <Card key = {user.id} coverImg = {user.coverImg} profileImg={user.profileImg} fullName ={user.fullName} desc = {user.desc} likeCount = {user.likeCount} postsCount = {user.postsCount} viewsCount = {user.viewsCount} />
      })

      }
    </div>
  )
}

export default App
