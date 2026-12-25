import { resumeData } from './resumeData';

// Short names and one-line summaries for lists. Full text lives in resumeData.
const short = {
  18: ['Cosmic Discovery', 'A solar system you can fly through, land on and break'],
  16: ['Singularity', 'A black hole simulator that traces real light paths'],
  17: ['Su-57 flight model', 'Quadratic drag, thrust vectoring and real energy loss'],
  3: ['Solar System', 'N-body gravity in C++, for the Congressional App Challenge'],
  13: ['Stellar classification', 'Sorting stars into spectral classes from their physical data'],
  2: ['Glioma detection', 'A two-stream network that reads MRI scans and clinical records'],
  14: ['Making the Solar System', 'The dev log behind the simulation'],
  7: ['Raspberry Pi VPN', 'A WireGuard gateway with its own firewall rules'],
  5: ['NVIDIA machine learning', 'Vision, sentiment and reinforcement learning models'],
  8: ['Sliding physics', 'Friction and momentum solved every frame in Roblox'],
  15: ['Elite Media Player', 'A desktop player for audio and video'],
  11: ['Cozmo, by voice', 'Spoken commands for a small robot'],
  9: ['Minecraft in Python', 'A voxel engine with generated terrain'],
  4: ['Roblox Studio work', 'Movement systems and procedural animation'],
  10: ["Scratch Cat's Adventure", 'My first platformer'],
  6: ['This site', 'A live ray-traced black hole and two jets'],
};

const videoId = (url = '') => url.match(/embed\/([\w-]+)/)?.[1];

export const work = [...resumeData.projects]
  .sort((a, b) => a.order - b.order)
  .map((p) => ({
    ...p,
    name: short[p.id]?.[0] ?? p.title,
    line: short[p.id]?.[1] ?? p.description,
    video: videoId(p.media?.url),
  }));

export const paragraphs = (text = '') => text.split(/\\n\\n|\n\n/).filter(Boolean);
