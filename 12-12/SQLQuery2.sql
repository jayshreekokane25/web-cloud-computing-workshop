SELECT UserID, FullName FROM Users WHERE UserID=1;
SELECT *FROM Tasks WHERE UserId=1
SELECT *FROM Categories WHERE CategoryID=3;

UPDATE Tasks SET DueDate='2026-12-31' WHERE TaskID='6';
UPDATE Tasks SET DueDate='2026-12-20' WHERE TaskID='2';
UPDATE Tasks SET DueDate='2026-12-25' WHERE TaskID='8';

SELECT name FROM dbo.Users Order By FullName Desc;
SELECT CategoryID, COUNT(*) AS TotalTasks From Tasks GROUP BY CategoryID;


--SELECT t.TaskID, t.title, u.FullName
--FROM Tasks t
--INNER JOIN Users u
--ON t.UserID = u.UserID;

SELECT Taskid, title, u.FullName
FROM Tasks t 
LEFT JOIN Users u
ON t.UserID = u.UserID;



