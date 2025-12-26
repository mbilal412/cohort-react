

const Card = (props) => {
    console.log(props);
    return (
        <div className="card  h-106 text-center w-75 bg-white p-2 rounded-2xl">
            <div className="cover-img width-full h-33 relative bg-amber-200 text-center rounded-2xl ">
                <img src={props.coverImg} alt="" className="h-full w-full rounded-2xl" />
                <div className="add inline-block absolute top-4 right-4 w-10 h-10 text-3xl rounded-full bg-gray-500 flex justify-center items-center align-middle">
                    +
                </div>
                <div className="profile-img w-24 h-24 p-1 absolute left-1/2 -translate-x-1/2 -bottom-12  rounded-full  bg-white bg-[conic-gradient(from_120deg,_white_0deg_120deg,_#e51123_120deg_150deg,_#992ecf_210deg_240deg,_#10b981_270deg_300deg,_#d9f840_330deg_360deg)]" >
                    <img src={props.profileImg} alt="" className="w-full h-full rounded-full object-cover object-center" />
                </div>
            </div>


            <div className="about mt-12 text-center w-5/6  inline-block">
                <h1 className="name font-bold text-[1.6rem]">{props.fullName}</h1>
                <div className="desc  text-gray-800 opacity-55 font-normal">{props.desc}</div>
            </div>



            <div className="analytics w-full bg-gray-300 flex justify-around items-center mt-4 py-4 rounded-3xl text-xl   font-normal ">
                <div className="likes"><span className="font-bold text-black">{props.likeCount}</span> <br /> <span className="opacity-65 text-lg">Likes</span> </div>
                <div className="posts"><span className="font-bold text-black">{props.postsCount}</span> <br /> <span className="opacity-65 text-lg">Posts</span> </div>
                <div className="views"><span className="font-bold text-black">{props.viewsCount}</span> <br /> <span className="opacity-65 text-lg">Views</span> </div>
            </div>

            <div className="socials mt-2 flex justify-center gap-12 text-lg">
                <i className="ri-instagram-line"></i>
                <i className="ri-twitter-x-line"></i>
                <i className="ri-threads-line"></i>
            </div>

        </div>
    )
}

export default Card
