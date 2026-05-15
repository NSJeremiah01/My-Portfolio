const SkillBar = ({ skill, level }) => {
return (
<div className="mb-3.75 w-full">
<div className="flex justify-between mb-1.25">
<span className="font-bold ">{skill}</span>
<span>{level}%</span>
</div>

<div className="w-full bg-[#e0e0e0] rounded-lg overflow-hidden">
        <div
          className="h-2.5 bg-#61dbfb"
          style={{ width: `${level}%`, transition: 'width 1s ease-in-out' }}
        />
      </div>


</div>


);

}

export default SkillBar;