export default function Story() {
    return(
        <div className="flex flex-col items-center mx-[8rem] p-12">
            <h1 className="text-[4rem] uppercase text-black"> Our Story </h1>
            <h2 className="text-[2rem] italic text-gray-400">
                Established in
                <span className="text-black">{""} 2008</span>
            </h2>
            <div className="text-black text-center text-[1.5rem] p-10 space-y-6">
                <p>
                In 2008, the Blue Symphony Orchestra was formed 
                by four (4) students who dubbed themselves as the “four crazy kids”. 
                They wanted to make an environment where musically inclined people could have fun, 
                build friendships, and learn new things through music performance and production.
                </p>
                <p>
                    Along the way, the Blue Symphony Orchestra has had the opportunity to 
                    work under the musical direction of professional conductor and musician, 
                    Rodel Noreli E. Lorenzo, for ten (10) years (2008-2018). 
                    His influence remains ever-present to this day and the Blue Symphony 
                    Orchestra is forever grateful.
                </p>
                <p>
                    The orchestra continues to thrive through the dedication of its members, 
                    in addition to the guidance and support of its alumni and Tito Rodel.
                </p>
            </div>
            
        </div>
    );
}