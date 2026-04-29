# 🔐 Secure Chat Visualization System

## 🚀 Overview
The Secure Chat Visualization System is a web-based application that demonstrates how messages are encrypted, transmitted, and decrypted using different cryptographic algorithms.

It simulates communication between two users (Client A and Client B) and visually shows the complete encryption pipeline through a server.

---

## 🌐 Live Demo
[Live Website For Demo](https://encryption-decryption-tau.vercel.app/)

---

## 🎯 Objective
- Understand encryption and decryption concepts
- Learn the difference between encryption and hashing
- Visualize secure communication systems
- Demonstrate how encrypted data can be intercepted

---

## 🧠 Tech Stack

| Technology | Purpose |
|------------|--------|
| React.js | UI & State Management |
| CryptoJS | Encryption & Hashing |
| JavaScript | Core Logic |
| CSS | Styling & Animations |

---

## 🏗️ System Architecture

Client A → Encryption → Transmission → Decryption → Client B

---

## 🔁 Working Flow

1. User enters message  
2. Message is encrypted  
3. Ciphertext is generated  
4. Message is transmitted  
5. Hacker (optional) intercepts ciphertext  
6. Message is decrypted  
7. Receiver gets original message  

---

## ⏱️ Pipeline Steps

| Step | Description |
|------|------------|
| 1 | Plain Text Received |
| 2 | Encrypting |
| 3 | Ciphertext Generated |
| 4 | Transmitting |
| 5 | Decrypting |
| 6 | Message Delivered |

---

## 🔐 Encryption Algorithms Used

---

### 🔹 1. Caesar Cipher
Type: Substitution Cipher  
Key: Shift Value  

Example:
HELLO → KHOOR (Shift = 3)

Working:
- Converts characters to ASCII values  
- Adds shift value  
- Uses modulo to wrap around alphabets  

Use Case:
- Basic understanding of encryption  

Weakness:
- Very weak (only 25 possible keys)

---

### 🔹 2. AES (Advanced Encryption Standard)
Type: Symmetric Encryption  
Key: Secret Key  

Working:
- Converts text into blocks  
- Applies multiple encryption rounds  
- Uses key-based transformation  

Process:
Plain Text → Encryption Rounds → Ciphertext  

Use Case:
- Banking systems  
- HTTPS security  
- Secure communication  

Strength:
- Highly secure and widely used  

---

### 🔹 3. Triple DES (3DES)
Type: Symmetric Encryption  

Working:
Encrypt → Decrypt → Encrypt  

Use Case:
- Legacy systems  

Weakness:
- Slower and less secure than AES  

---

### 🔹 4. Rabbit Cipher
Type: Stream Cipher  

Working:
Plain XOR Keystream = Cipher  

Use Case:
- Real-time communication  

Strength:
- Very fast and efficient  

---

### 🔹 5. MD5
Type: Hashing (One-way)  

Example:
Hello → 8b1a9953c4611296a827abf8c47804d7  

Working:
- Converts input into fixed 128-bit hash  

Use Case:
- File integrity checking  

Weakness:
- Not secure (collisions possible)  

---

### 🔹 6. SHA-256
Type: Hashing (One-way)  

Example:
Hello → 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969  

Working:
- Produces 256-bit hash  

Use Case:
- Password hashing  
- Blockchain  

Strength:
- Highly secure  

---

## 🔑 Encryption vs Hashing

| Feature | Encryption | Hashing |
|--------|-----------|--------|
| Reversible | Yes | No |
| Output Size | Variable | Fixed |
| Use Case | Secure communication | Data integrity |

---

## 👨‍💻 Hacker Mode

When enabled:
- Shows intercepted ciphertext  
- Does NOT show original message  

Plain ❌  
Cipher ✔️  

Purpose:
- Demonstrates data security and confidentiality  

---

## ⚙️ How to Run

git clone https://github.com/your-username/secure-chat  
cd secure-chat  
npm install  
npm start  

---

## 🎮 How to Use

1. Select encryption algorithm  
2. Enter key (if required)  
3. Type message  
4. Click Send  
5. Watch encryption pipeline  
6. Enable Hacker Mode (optional)  

---

## ⚠️ Limitations

- Not true end-to-end encryption (simulation only)  
- Key is manually entered  
- No authentication mechanism  

---

## 🧠 Key Concepts

- Encryption vs Hashing  
- Symmetric Encryption  
- Stream vs Block Cipher  
- Cybersecurity basics  

---

## 📌 Conclusion

This project helps visualize how secure communication works by demonstrating encryption, transmission, and decryption processes using real-world cryptographic techniques.

---

## 👨‍💻 Author
Harshit Jaiswal
