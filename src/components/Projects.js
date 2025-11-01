import React from 'react';

const projects = [
  { id:1, title:'Mock BMW Website', desc:"A mock BMW website designed and developed using HTML and CSS.", img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTflDFPbdfNl0ZAOXFCbN-xOjzk4bVyBsDaNv3XDjSJVrQRUvbV_vddUQcj4654Kjfy3ZE&usqp=CAU' },
  { id:2, title:'Two Games using js', desc:"It's a set of games — one that tests memory and another that depends on luck.", img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdVOLum5tgMsfopbepjEiwRFvDs4aiUEzD3A&s' }
];

export default function Projects(){
  return (
    <section className="container py-5">
      <h2 className="mb-4 text-center">Projects</h2>
      <div className="row">
        {projects.map(p=>(
          <div className="col-md-6 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img src={p.img} className="card-img-top" alt={p.title} loading="lazy" />
              <div className="card-body">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">{p.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}