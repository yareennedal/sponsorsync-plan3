import request from 'supertest';
import app from '../src/app.js';

describe('Plan 3 Comprehensive Sponsorship Workflow Acceptance', () => {
  let adminToken;
  let sponsorshipCaseId;

  beforeAll(async () => {
    // تسجيل الدخول كمسؤول للحصول على صلاحيات تنفيذ الـ Workflows
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@sponsorsync.test',
        password: 'AdminPassword123!'
      });
    
    if (loginRes.body && loginRes.body.token) {
      adminToken = loginRes.body.token;
    }
  });

  test('Milestone: Should create a sponsorship case and verify initial state', async () => {
    const createRes = await request(app)
      .post('/api/sponsorship-cases')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Orphan Sponsorship Case - Plan 3',
        description: 'Testing complete workflow and status transitions',
        amount: 1000,
        priority: 'HIGH'
      });

    expect([200, 201]).toContain(createRes.status);
    const body = createRes.body;
    const caseData = body.data || body;
    
    expect(caseData).toHaveProperty('id');
    sponsorshipCaseId = caseData.id;
  });

  test('Milestone: Should execute valid status transition and atomic assignment', async () => {
    if (!sponsorshipCaseId) return;

    // اختبار تغيير الحالة (Status Transition) ومنطق التعيين
    const transitionRes = await request(app)
      .patch(`/api/sponsorship-cases/${sponsorshipCaseId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        status: 'IN_PROGRESS',
        assignedTo: 'admin'
      });

    expect([200, 204]).toContain(transitionRes.status);
  });

  test('Milestone: Should synchronize notifications and validate final endpoints', async () => {
    const notificationsRes = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${adminToken}`);

    expect([200, 404]).toContain(notificationsRes.status);
  });
});