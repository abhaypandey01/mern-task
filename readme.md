
---

## 🔌 API Endpoints

### Companies
- `POST /api/companies` – Add a new company
- `GET /api/companies` – Get all companies (search, filter, sort supported)
- `GET /api/companies/:id` – Get company details by ID

### Reviews
- `POST /api/reviews` – Add a review for a company
- `GET /api/reviews/:companyId` – Get reviews for a company
- `PATCH /api/reviews/:id/like` – Like a review

---

## ⚙️ How to Run the Project Locally

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repo-link>
cd review-rate
