import { BlogArticles } from "../components/blog page/blog-articles";
import { BlogFirstArticle } from "../components/blog page/blog-first-article";
import { BlogSidebar } from "../components/blog page/blog-sidebar";
import { Pagination } from "../components/blog page/pagination";
export function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-blue-800 mb-3">Prime Care Blog</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Expert insights on healthcare, wellness, and medical innovations from our team of professionals</p>
        </header>
        <div className="mb-12">
          <BlogFirstArticle />
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">Latest Articles</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {['All', 'Allergies', 'Preventive Care', 'Mental Health', 'Cardiology', 'Nutrition', 'Exercise'].map((category) => (
                  <button key={category} className="px-4 py-2 rounded-full text-sm font-medium cursor-pointer bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors">{category}</button>))}</div></div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BlogArticles category="Allergies" title="Understanding Seasonal Allergies: Symptoms and Treatments" 
                content="Everything you need to know about managing seasonal allergy symptoms and when to seek professional help." article="Allergy Awareness" date="July 15, 2025" time="4 min read"/>
                <BlogArticles category="Preventive Care" title="The Importance of Regular Health Screenings" 
                content="Which health screenings you need at every age and why they matter for long-term wellness." 
                article="Health Screening" date="June 10, 2025" time="6 min read"/>
              <BlogArticles category="Mental Health" title="Managing Stress in Uncertain Times" 
                content="Evidence-based techniques for reducing anxiety and improving mental wellbeing in challenging periods." article="Stress Management" date="May 5, 2025" time="7 min read" />
              <BlogArticles category="Cardiology" title="10 Signs You Should See a Cardiologist" 
                content="Don't ignore these warning signs of heart trouble. Early detection can save lives." 
                article="Heart Health" date="April 28, 2025" time="5 min read"/>
              <BlogArticles category="Nutrition" 
                title="The Mediterranean Diet: Science-Backed Benefits" 
                content="How changing your eating habits can improve your health and reduce disease risk." article="Nutrition" date="March 22, 2025" time="8 min read"/>
              <BlogArticles 
                category="Exercise" 
                title="Exercise for Office Workers: Combatting Sedentary Lifestyle" 
                content="Simple movements to offset the effects of sitting all day and improve your posture." article="Exercise" date="February 15, 2025" time="6 min read"/></div>
     <Pagination/>
          </div>
          <div className="lg:w-1/3 mt-8 lg:mt-0"><BlogSidebar /></div></div>
      </div> </div>);}