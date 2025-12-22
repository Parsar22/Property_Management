import { Router } from 'express';

const router = Router();

// Example route
router.get('/', (req, res) => {
  res.json({ message: 'Property Management API' });
});

// Import and use other route modules here
import landlordRoutes from './landlords';
// import propertyRoutes from './properties';
// import tenantRoutes from './tenants';

router.use('/landlords', landlordRoutes);
// router.use('/properties', propertyRoutes);
// router.use('/tenants', tenantRoutes);

export default router;

