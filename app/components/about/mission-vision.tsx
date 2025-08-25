export default function MissionVision() {
    return(
        <div className="flex flex-col gap-8 mx-[12rem] space-y-6">
            <div className="flex flex-row space-x-10">
                <div>
                    <h2 className="text-[#F1B850] text-[4rem] uppercase mb-6">
                    Mission
                    </h2>
                    <p className="text-black text-[1.5rem]">
                        Our mission is to cultivate awareness and 
                        passion for orchestral music within the Ateneo community through the engagement of our audiences 
                        in orchestral performances and the growth of our members in all aspects of 
                        music competencies and character formation.
                    </p>   
                </div>
                <div className="bg-black w-[100%] h-70"></div>
                
            </div>
            <div className="flex flex-row space-x-10">
                <div className="bg-black w-[100%] h-70"></div>
                <div>
                    <h2 className="text-[#F1B850] text-[4rem] uppercase mb-6">
                    Vision
                    </h2>
                    <p className="text-black text-[1.5rem]">
                        The Blue Symphony Orchestra envisions itself as a community for 
                        Filipino artistry—an organization whose primary focus is the 
                        holistic development of its members, deeply rooted in the 
                        Ignatian values of services and excellence, through musical 
                        performance, production, and arrangement.
                    </p>   
                </div>
                
            </div>
        </div>
    );
}