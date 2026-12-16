select SYSTEM_USER as login_user
select 'Hello World'
select N'Hello World'
select 'जयश्री'
select N'जयश्री'
select 
@@VERSION AS SQLServerversion,
DB_NAME() AS Currentdb,
SYSTEM_USER AS Loginname;

CREATE DATABASE TodoAppDB 

CREATE TABLE Users(
 UserID int IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
 FullName nvarchar(100) NOT NULL,
 Email nvarchar(150) NOT NULL,
 CreatedAt datetime2
 CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
 CONSTRAINT UQ_Users_Email UNIQUE (Email))

 CREATE TABLE dbo.Categories(
 CategoryID int IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
 CategoryName nvarchar(50) NOT NULL,
 CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName));

 CREATE TABLE dbo.Tasks(
 TaskID int IDENTITY(1,1) CONSTRAINT PK_Tasks PRIMARY KEY,
 Title nvarchar(150) NOT NULL,
 Description nvarchar(500) NULL,

 UserID int NOT NULL,
 CategoryID int NULL,
 Status nvarchar(20)
 CONSTRAINT DF_Tasks_Status DEFAULT N'PENDING',
 DueDate date NULL,
 CreatedAt datetime2
 CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),
 CONSTRAINT FK_Tasks_Users
 FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
 CONSTRAINT FK_Tasks_Categories
 FOREIGN KEY (CategoryID) REFERENCES dbo.Categories(CategoryID),
 CONSTRAINT CK_Tasks_Status
CHECK (Status IN(N'Pending', N'In Progress',N'Completed')));

INSERT INTO Users(FullName, Email)
VALUES (N'Jayshree Kokane', N'xyz@gamil.com'),
       (N'Shraddha Kapoor', N'abc@gmail.com'),
       (N'Rohit Saraf', N'pqr@gmail.com')

INSERT INTO Categories(CategoryName)
VALUES(N'Personal'),
      (N'Learning'),
      (N'Work'),
      (N'Shopping');

INSERT INTO Tasks(Title, Description, UserID, CategoryID)
VALUES (N'read a book', N'get a book from library', 1,1),
       (N'pay bill', N'electricity bill',2,1),
       (N'vehicle services', N'book appointment',1,1),

       (N'send email', N'apply for leave',1,2),
       (N'farewell', N'college farewell',2,2),
       (N'team lunch', N'team lunch',3,2),

       (N'learn js',N'learn javscript',3,3),
       (N'learn html', N'learn html frm youtube',2,3),
       (N'learn css', N'learn bootstrap',1,3),

       (N'headphones', N'buy a new headphone',3,4),
       (N'grocery', N'order the grocert',2,4),
       (N'googles', N'buy a blue light glasses',2,2);



