import { Request, Response } from 'express';
import { LandlordModel } from '../models/LandlordModel';
import { PropertyModel } from '../models/PropertyModel';

export const landlordController = {
  // Get all landlords
  getAll: async (req: Request, res: Response) => {
    try {
      const landlords = await LandlordModel.findAll();
      res.json(landlords);
    } catch (error) {
      console.error('Error fetching landlords:', error);
      res.status(500).json({ error: 'Failed to fetch landlords' });
    }
  },

  // Get landlord by ID
  getById: async (req: Request, res: Response) => {
    try {
      const id = req.params.id; // UUID is a string
      const landlord = await LandlordModel.findById(id);

      if (!landlord) {
        return res.status(404).json({ error: 'Landlord not found' });
      }

      res.json(landlord);
    } catch (error) {
      console.error('Error fetching landlord:', error);
      res.status(500).json({ error: 'Failed to fetch landlord' });
    }
  },

  // Create new landlord
  create: async (req: Request, res: Response) => {
    try {
      const landlord = await LandlordModel.create(req.body);
      res.status(201).json(landlord);
    } catch (error) {
      console.error('Error creating landlord:', error);
      res.status(500).json({ error: 'Failed to create landlord' });
    }
  },

  // Update landlord
  update: async (req: Request, res: Response) => {
    try {
      const id = req.params.id; // UUID is a string
      const landlord = await LandlordModel.update(id, req.body);
      res.json(landlord);
    } catch (error) {
      console.error('Error updating landlord:', error);
      res.status(500).json({ error: 'Failed to update landlord' });
    }
  },

  // Delete landlord
  delete: async (req: Request, res: Response) => {
    try {
      const id = req.params.id; // UUID is a string
      await LandlordModel.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting landlord:', error);
      res.status(500).json({ error: 'Failed to delete landlord' });
    }
  },

  // Get all properties for a landlord by landlord name
  getPropertiesByName: async (req: Request, res: Response) => {
    try {
      const { name } = req.params;

      if (!name) {
        return res.status(400).json({ error: 'Landlord name is required' });
      }

      const landlord = await LandlordModel.findByName(name);

      if (!landlord) {
        return res.status(404).json({ error: 'Landlord not found' });
      }

      const properties = await PropertyModel.findByLandlordId(landlord.id);

      return res.json({
        landlord,
        properties,
      });
    } catch (error) {
      console.error('Error fetching properties for landlord:', error);
      res.status(500).json({ error: 'Failed to fetch properties for landlord' });
    }
  },
};

