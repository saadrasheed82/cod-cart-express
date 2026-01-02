import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

interface AffiliateLinkAttributes {
  id: number;
  productId: number;
  amazonUrl: string;
  affiliateUrl: string;
  clickCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AffiliateLinkCreationAttributes extends Optional<AffiliateLinkAttributes, 'id' | 'clickCount'> {}

class AffiliateLink extends Model<AffiliateLinkAttributes, AffiliateLinkCreationAttributes> implements AffiliateLinkAttributes {
  public id!: number;
  public productId!: number;
  public amazonUrl!: string;
  public affiliateUrl!: string;
  public clickCount!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AffiliateLink.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'product_id',
      references: {
        model: 'products',
        key: 'id',
      },
    },
    amazonUrl: {
      type: DataTypes.STRING(1000),
      allowNull: false,
      field: 'amazon_url',
    },
    affiliateUrl: {
      type: DataTypes.STRING(1000),
      allowNull: false,
      field: 'affiliate_url',
    },
    clickCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'click_count',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: 'affiliate_links',
    timestamps: true,
    underscored: true,
  }
);

AffiliateLink.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product',
});

Product.hasMany(AffiliateLink, {
  foreignKey: 'productId',
  as: 'affiliateLinks',
});

export default AffiliateLink;
