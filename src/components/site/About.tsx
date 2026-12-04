const statement =
  "I turn ideas into web apps people can use, help teams deliver them, and learn every new tool by building something real.";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="sr-only">About</h2>
        <p className="statement">
          {statement.split(" ").map((w, i) => <span className="w" key={i}>{w} </span>)}
        </p>
        <dl className="facts">
          <div className="rise"><dt>Master of Computer Applications, 2022–2024</dt><dd>Datta Meghe Institute of Higher Education and Research, Wardha. CGPA 8.4/10</dd></div>
          <div className="rise"><dt>BSc Computer Science, 2019–2022</dt><dd>New Arts, Commerce and Science College, Wardha</dd></div>
          <div className="rise"><dt>Courses</dt><dd>Agile Software Development, and Introduction to Front-end Development with ReactJS</dd></div>
          <div className="rise"><dt>Languages I speak</dt><dd>Marathi (native), Hindi, English</dd></div>
        </dl>
        <div className="paper rise">
          <h3>Leveraging Artificial Intelligence and Transfer Learning in Medical Imaging</h3>
          <div>
            <p>
              I am first author of this paper on using AI to classify medical images, written with Dr. Chitra Dhawale and
              published by IEEE. Presented at the 2024 International Conference on Healthcare Innovations, Software and
              Engineering Technologies (HISET) in Karad, India. Pages 414–417.
            </p>
            <a className="text-link" href="https://doi.org/10.1109/HISET61796.2024.00120" target="_blank" rel="noopener noreferrer">
              Read the paper
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
