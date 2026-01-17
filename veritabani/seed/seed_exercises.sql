INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Barbell Bench Press','', id,'intermediate','/images/bench.jpg','https://www.youtube.com/watch?v=T7D9Cr-904' FROM muscles WHERE name='chest';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Incline Dumbbell Press','', id,'intermediate','/images/incline.jpg','https://www.youtube.com/watch?v=8-6k2SkJ2fQ' FROM muscles WHERE name='chest';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Cable Fly','', id,'beginner','/images/cablefly.jpg','https://www.youtube.com/watch?v=eaxuI5H8LxE' FROM muscles WHERE name='chest';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Pull Up','', id,'intermediate','/images/pullup.jpg','https://www.youtube.com/watch?v=eGoI4YlbE5g' FROM muscles WHERE name='back';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Barbell Row','', id,'intermediate','/images/row.jpg','https://www.youtube.com/watch?v=vT2GjY_Umpw' FROM muscles WHERE name='back';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Lat Pulldown','', id,'beginner','/images/lat.jpg','https://www.youtube.com/watch?v=CAwf7n6Luuc' FROM muscles WHERE name='back';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Squat','', id,'intermediate','/images/squat.jpg','https://www.youtube.com/watch?v=UxJrq3J6Z-c' FROM muscles WHERE name='legs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Romanian Deadlift','', id,'intermediate','/images/rdl.jpg','https://www.youtube.com/watch?v=DJiJQ2mZInM' FROM muscles WHERE name='legs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Leg Press','', id,'beginner','/images/legpress.jpg','https://www.youtube.com/watch?v=IZxyjW7ki8A' FROM muscles WHERE name='legs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Lunge','', id,'beginner','/images/lunge.jpg','https://www.youtube.com/watch?v=QOVaHwm-Q6U' FROM muscles WHERE name='legs';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Overhead Press','', id,'intermediate','/images/ohp.jpg','https://www.youtube.com/watch?v=B-aVuyhvLU4' FROM muscles WHERE name='shoulders';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Lateral Raise','', id,'beginner','/images/lateral.jpg','https://www.youtube.com/watch?v=-t7fuZ0KhDA' FROM muscles WHERE name='shoulders';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Rear Delt Fly','', id,'beginner','/images/reardelt.jpg','https://www.youtube.com/watch?v=ctkY6QfYV40' FROM muscles WHERE name='shoulders';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Barbell Curl','', id,'beginner','/images/curl.jpg','https://www.youtube.com/watch?v=ykDmR7FXhA' FROM muscles WHERE name='arms';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Triceps Pushdown','', id,'beginner','/images/pushdown.jpg','https://www.youtube.com/watch?v=2-LAMcpuODU' FROM muscles WHERE name='arms';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Hammer Curl','', id,'beginner','/images/hammercurl.jpg','https://www.youtube.com/watch?v=zC3nKQkGkIs' FROM muscles WHERE name='arms';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Crunch','', id,'beginner','/images/crunch.jpg','https://www.youtube.com/watch?v=Xyd_fa5zoEU' FROM muscles WHERE name='abs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Plank','', id,'beginner','/images/plank.jpg','https://www.youtube.com/watch?v=pSHjTRCQxIw' FROM muscles WHERE name='abs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Hanging Leg Raise','', id,'intermediate','/images/legraise.jpg','https://www.youtube.com/watch?v=t9i1QqY8bY0' FROM muscles WHERE name='abs';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Deadlift','', id,'advanced','/images/deadlift.jpg','https://www.youtube.com/watch?v=ytGaGIn3SjE' FROM muscles WHERE name='back';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Chest Dip','', id,'intermediate','/images/dip.jpg','https://www.youtube.com/watch?v=6kALZikXxLc' FROM muscles WHERE name='chest';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Calf Raise','', id,'beginner','/images/calf.jpg','https://www.youtube.com/watch?v=YMmgjQ803o-k' FROM muscles WHERE name='legs';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Face Pull','', id,'beginner','/images/facepull.jpg','https://www.youtube.com/watch?v=rep-QVOk3dA' FROM muscles WHERE name='shoulders';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Skull Crusher','', id,'intermediate','/images/skull.jpg','https://www.youtube.com/watch?v=d_KZxkY_0cM' FROM muscles WHERE name='arms';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Seated Row','', id,'beginner','/images/seatedrow.jpg','https://www.youtube.com/watch?v=GZbfZ033f74' FROM muscles WHERE name='back';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Hip Thrust','', id,'intermediate','/images/hipthrust.jpg','https://www.youtube.com/watch?v=QSZ3KxW90A' FROM muscles WHERE name='legs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Bulgarian Split Squat','', id,'intermediate','/images/bulgarian.jpg','https://www.youtube.com/watch?v=2C-uNgKwPLE' FROM muscles WHERE name='legs';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Preacher Curl','', id,'beginner','/images/preacher.jpg','https://www.youtube.com/watch?v=CFBZ4j5eB-4' FROM muscles WHERE name='arms';

INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Arnold Press','', id,'intermediate','/images/arnold.jpg','https://www.youtube.com/watch?v=vKr3Nhg1ZKQ' FROM muscles WHERE name='shoulders';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Incline Row','', id,'beginner','/images/inclinerow.jpg','https://www.youtube.com/watch?v=EXb2l4S0Q3Y' FROM muscles WHERE name='back';
INSERT INTO exercises(name,description,muscle_id,difficulty,image_url,video_url)
SELECT 'Chest Press Machine','', id,'beginner','/images/chestmachine.jpg','https://www.youtube.com/watch?v=DI9B96K2fUI' FROM muscles WHERE name='chest';
