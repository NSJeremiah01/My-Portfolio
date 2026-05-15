import { Observer } from "gsap/src/all";
import { useEffect,useRef, useState } from "react";

export const skills = [
{ name: 'React/Frontend', level: 85},
{ name: 'Node.js/Backend', level: 75},
{ name: 'UI/UX Design', level: 70},
{ name: 'Database (MongoDB/SQL)', level: 72},

];


export function SkillSet ({ name, level}) {
const [width, setWidth] = useState(0);
const ref = useRef(null);

useEffect(() => {
const observer = new IntersectionObserver(
  ([entry]) => {
  if (entry.isIntersecting) {
    setWidth(level);
    observer.disconnect();
  }
  },
  { threshold: 0.3}

);

if (ref.current) observer.observe(ref.current)
  return () => observer.disconnect();
}, [level]);


return (
<div ref={ref}>
<div className="flex justify-between text-sm text-white/70 mb-1">
 <span>{name}</span>
 <span>{level}%</span>
</div>
<div className="w-full bg-white/10 rounded-full h-2">
 <div className="bg-green-500 h-2 rounded-full transition-all duration-700 ease-out" style={{ width: `${width}%`}}
 />
</div>

</div>

);

}

export default skills;