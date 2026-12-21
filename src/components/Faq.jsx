import { REPLY_TIME } from '../data/meta';

const QUESTIONS = [
  ['Is the black hole on this page real physics?', 'The way it bends light is. Every pixel follows a light path through Schwarzschild spacetime, with Doppler and gravitational shift where it meets the disk. The disk’s streaks and exact colours are my own styling.'],
  ['Can I run Singularity myself?', 'Yes, on Windows. The GitHub repository has an installer, and you can also build it from source with Visual Studio 2022. An NVIDIA GPU makes it faster, but it falls back to the CPU without one.'],
  ['What do you build with?', 'Mostly Python and C++, with CUDA when something needs the GPU. I use Luau for Roblox physics, and React and Three.js for the web.'],
  ['Do you take on freelance work?', 'Yes. I have done freelance game and physics work since 2023. Send me a short description of what you need and when you need it.'],
  ['How quickly will you reply?', `Within ${REPLY_TIME}.`],
];

export default function Faq() {
  return (
    <section className="faq" id="questions">
      <h2>Questions</h2>
      <div>
        {QUESTIONS.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}
