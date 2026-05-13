import React from 'react';
import {
  Code2,
  Database,
  Globe,
  Server,
  Cloud,
  GitBranch,
  Smartphone,
  Palette,
  BarChart3,
  Zap,
  Layers,
  Terminal,
  FileCode,
  Network,
  Bot,
  Brain,
  Container,
  Workflow,
  Bug,
  TestTube,
  Rocket,
  Target,
  Lightbulb,
  Eye,
} from 'lucide-react';

// Icon mapping for different technologies
const techIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  // Frontend
  'React.js': Code2,
  'React': Code2,
  'Next.js': Globe,
  'Next': Globe,
  'React Native': Smartphone,
  'Redux': Layers,
  'Material UI': Palette,
  'HTML5': Globe,
  'CSS3': Palette,
  'Tailwind CSS': Palette,
  'Tailwind': Palette,
  
  // Backend
  'Node.js': Server,
  'Node': Server,
  'Express.js': Server,
  'Express': Server,
  'REST APIs': Network,
  'REST': Network,
  'API': Network,
  'MySQL': Database,
  'MongoDB': Database,
  'SQL': Database,
  'Python': Code2,
  'PHP': FileCode,
  
  // Tools & Workflow
  'Git': GitBranch,
  'Postman': TestTube,
  'Linux CLI': Terminal,
  'AWS EC2': Cloud,
  'AWS S3': Cloud,
  'AWS': Cloud,
  'Jenkins': Workflow,
  'CI/CD': Workflow,
  
  // Data & Analytics
  'Pandas': BarChart3,
  'NumPy': BarChart3,
  'Power BI': BarChart3,
  'Excel': BarChart3,
  'LangChain': Brain,
  'LangChain.js': Brain,
  
  // CMS & Other
  'WordPress': Globe,
  'Elementor': Palette,
  'Multilingual': Globe,
  
  // AI/ML
  'OpenRouter': Bot,
  'AI': Brain,
  'TensorFlow.js': Brain,
  'TensorFlow': Brain,
  'Object Detection': Eye,
  
  // DevOps
  'Docker': Container,
  'Kubernetes': Container,
  
  // General
  'Debounced Search': Zap,
  'Backend Pagination': Database,
  'Mobile UX': Smartphone,
  
  // Default fallback
  'default': Code2,
};

export function getTechIcon(techName: string): React.ComponentType<{ size?: number; className?: string }> {
  // Try exact match first
  if (techIconMap[techName]) {
    return techIconMap[techName];
  }
  
  // Try partial matches
  const normalizedTech = techName.toLowerCase();
  
  // Check for partial matches
  for (const [key, icon] of Object.entries(techIconMap)) {
    if (key !== 'default' && key.toLowerCase().includes(normalizedTech) || normalizedTech.includes(key.toLowerCase())) {
      return icon;
    }
  }
  
  // Return default icon
  return techIconMap['default'];
}

export default techIconMap;
