# ใช้ Node 22 (Debian base image — ไม่ใช่ Alpine)
FROM node:22-bullseye

WORKDIR /app

# คัดลอกไฟล์ package.json และ package-lock.json (ถ้ามี) ก่อน
COPY package*.json ./

# ติดตั้ง dependencies รวม devDependencies (ถ้ายังไม่ติดตั้ง)
RUN npm install --include=dev

# คัดลอกทุกไฟล์เข้ามา
COPY . .

EXPOSE 5173

# รัน vite dev server แบบ host network
CMD ["npm", "run", "dev", "--", "--host"]
