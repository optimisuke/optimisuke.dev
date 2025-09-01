'use client';

import { useEffect, useRef } from 'react';

interface Boid {
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  acceleration: { x: number; y: number };
  maxSpeed: number;
  maxForce: number;
}

const FlockingSketch = () => {
  const sketchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sketchRef.current || typeof window === 'undefined') return;

    import('p5').then((p5Module) => {
      const p5 = p5Module.default;
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sketch = (p: any) => {
        const flock: Boid[] = [];

        p.setup = () => {
          p.createCanvas(p.windowWidth, p.windowHeight);
          
          for (let i = 0; i < 150; i++) {
            flock.push(createBoid(p.random(p.width), p.random(p.height)));
          }
        };

        p.draw = () => {
          p.background(20, 20, 30);
          
          for (const boid of flock) {
            flockBehavior(boid, flock);
            update(boid);
            borders(boid);
            render(p, boid);
          }
        };

        p.mousePressed = () => {
          flock.push(createBoid(p.mouseX, p.mouseY));
        };

        p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight);
        };

        function createBoid(x: number, y: number): Boid {
          const vel = p.createVector(p.random(-1, 1), p.random(-1, 1));
          return {
            position: { x, y },
            velocity: { x: vel.x, y: vel.y },
            acceleration: { x: 0, y: 0 },
            maxSpeed: 2,
            maxForce: 0.03
          };
        }

        function flockBehavior(boid: Boid, boids: Boid[]) {
          const sep = separate(boid, boids);
          const ali = align(boid, boids);
          const coh = cohesion(boid, boids);

          sep.x *= 1.5;
          sep.y *= 1.5;
          ali.x *= 1.0;
          ali.y *= 1.0;
          coh.x *= 1.0;
          coh.y *= 1.0;

          applyForce(boid, sep);
          applyForce(boid, ali);
          applyForce(boid, coh);
        }

        function separate(boid: Boid, boids: Boid[]): { x: number; y: number } {
          const desiredSeparation = 25.0;
          const steer = { x: 0, y: 0 };
          let count = 0;

          for (const other of boids) {
            const d = p.dist(boid.position.x, boid.position.y, other.position.x, other.position.y);
            if (d > 0 && d < desiredSeparation) {
              const diff = { 
                x: boid.position.x - other.position.x, 
                y: boid.position.y - other.position.y 
              };
              const mag = Math.sqrt(diff.x * diff.x + diff.y * diff.y);
              if (mag > 0) {
                diff.x /= mag;
                diff.y /= mag;
                diff.x /= d;
                diff.y /= d;
                steer.x += diff.x;
                steer.y += diff.y;
                count++;
              }
            }
          }

          if (count > 0) {
            steer.x /= count;
            steer.y /= count;
            const mag = Math.sqrt(steer.x * steer.x + steer.y * steer.y);
            if (mag > 0) {
              steer.x = (steer.x / mag) * boid.maxSpeed;
              steer.y = (steer.y / mag) * boid.maxSpeed;
            }
            steer.x -= boid.velocity.x;
            steer.y -= boid.velocity.y;
            const steerMag = Math.sqrt(steer.x * steer.x + steer.y * steer.y);
            if (steerMag > boid.maxForce) {
              steer.x = (steer.x / steerMag) * boid.maxForce;
              steer.y = (steer.y / steerMag) * boid.maxForce;
            }
          }
          return steer;
        }

        function align(boid: Boid, boids: Boid[]): { x: number; y: number } {
          const neighborDist = 50;
          const sum = { x: 0, y: 0 };
          let count = 0;

          for (const other of boids) {
            const d = p.dist(boid.position.x, boid.position.y, other.position.x, other.position.y);
            if (d > 0 && d < neighborDist) {
              sum.x += other.velocity.x;
              sum.y += other.velocity.y;
              count++;
            }
          }

          if (count > 0) {
            sum.x /= count;
            sum.y /= count;
            const mag = Math.sqrt(sum.x * sum.x + sum.y * sum.y);
            if (mag > 0) {
              sum.x = (sum.x / mag) * boid.maxSpeed;
              sum.y = (sum.y / mag) * boid.maxSpeed;
            }
            const steer = { x: sum.x - boid.velocity.x, y: sum.y - boid.velocity.y };
            const steerMag = Math.sqrt(steer.x * steer.x + steer.y * steer.y);
            if (steerMag > boid.maxForce) {
              steer.x = (steer.x / steerMag) * boid.maxForce;
              steer.y = (steer.y / steerMag) * boid.maxForce;
            }
            return steer;
          } else {
            return { x: 0, y: 0 };
          }
        }

        function cohesion(boid: Boid, boids: Boid[]): { x: number; y: number } {
          const neighborDist = 50;
          const sum = { x: 0, y: 0 };
          let count = 0;

          for (const other of boids) {
            const d = p.dist(boid.position.x, boid.position.y, other.position.x, other.position.y);
            if (d > 0 && d < neighborDist) {
              sum.x += other.position.x;
              sum.y += other.position.y;
              count++;
            }
          }

          if (count > 0) {
            sum.x /= count;
            sum.y /= count;
            return seek(boid, sum);
          } else {
            return { x: 0, y: 0 };
          }
        }

        function seek(boid: Boid, target: { x: number; y: number }): { x: number; y: number } {
          const desired = { x: target.x - boid.position.x, y: target.y - boid.position.y };
          const mag = Math.sqrt(desired.x * desired.x + desired.y * desired.y);
          if (mag > 0) {
            desired.x = (desired.x / mag) * boid.maxSpeed;
            desired.y = (desired.y / mag) * boid.maxSpeed;
          }

          const steer = { x: desired.x - boid.velocity.x, y: desired.y - boid.velocity.y };
          const steerMag = Math.sqrt(steer.x * steer.x + steer.y * steer.y);
          if (steerMag > boid.maxForce) {
            steer.x = (steer.x / steerMag) * boid.maxForce;
            steer.y = (steer.y / steerMag) * boid.maxForce;
          }
          return steer;
        }

        function applyForce(boid: Boid, force: { x: number; y: number }) {
          boid.acceleration.x += force.x;
          boid.acceleration.y += force.y;
        }

        function update(boid: Boid) {
          boid.velocity.x += boid.acceleration.x;
          boid.velocity.y += boid.acceleration.y;
          
          const velMag = Math.sqrt(boid.velocity.x * boid.velocity.x + boid.velocity.y * boid.velocity.y);
          if (velMag > boid.maxSpeed) {
            boid.velocity.x = (boid.velocity.x / velMag) * boid.maxSpeed;
            boid.velocity.y = (boid.velocity.y / velMag) * boid.maxSpeed;
          }
          
          boid.position.x += boid.velocity.x;
          boid.position.y += boid.velocity.y;
          boid.acceleration.x = 0;
          boid.acceleration.y = 0;
        }

        function borders(boid: Boid) {
          if (boid.position.x < -10) boid.position.x = p.width + 10;
          if (boid.position.y < -10) boid.position.y = p.height + 10;
          if (boid.position.x > p.width + 10) boid.position.x = -10;
          if (boid.position.y > p.height + 10) boid.position.y = -10;
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        function render(p: any, boid: Boid) {
          const theta = Math.atan2(boid.velocity.y, boid.velocity.x) + p.PI / 2;
          p.fill(200, 100);
          p.stroke(0);
          p.push();
          p.translate(boid.position.x, boid.position.y);
          p.rotate(theta);
          p.beginShape();
          p.vertex(0, -8);
          p.vertex(-6, 6);
          p.vertex(6, 6);
          p.endShape(p.CLOSE);
          p.pop();
        }
      };

      const p5Instance = new p5(sketch, sketchRef.current!);

      return () => {
        p5Instance.remove();
      };
    });
  }, []);

  return <div ref={sketchRef} className="fixed inset-0 -z-10" />;
};

export default FlockingSketch;