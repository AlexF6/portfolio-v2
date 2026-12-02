import { buildMathFormation, type HeroShape, type MorphTarget } from './orbitalFormations';

export interface FormationWorkerRequest {
  targets: Exclude<MorphTarget, 'contact'>[];
  count: number;
  shape: HeroShape;
}

export interface FormationWorkerResponse {
  target: Exclude<MorphTarget, 'contact'>;
  buffer: ArrayBuffer;
}

self.addEventListener('message', (event: MessageEvent<FormationWorkerRequest>) => {
  const { targets, count, shape } = event.data;
  for (const target of targets) {
    const arr = buildMathFormation(target, count, shape);
    const buffer = arr.buffer as ArrayBuffer;
    const msg: FormationWorkerResponse = { target, buffer };
    (self as unknown as Worker).postMessage(msg, [buffer]);
  }
});
