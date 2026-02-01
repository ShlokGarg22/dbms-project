import React, { useState } from 'react';
import { Database, Info, ZoomIn, ZoomOut, Maximize2, Move } from 'lucide-react';

export default function FiverrERDiagram() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [zoom, setZoom] = useState(0.8);
  const [showAllAttributes, setShowAllAttributes] = useState(true);
  const [dragging, setDragging] = useState(null);

  // Initial state for entities (make them stateful so they can move)
  const [entities, setEntities] = useState([
    { 
      id: 'users', 
      name: 'USERS', 
      x: 200, 
      y: 300,
      type: 'strong',
      attributes: [
        { name: 'user_id', type: 'key', x: 60, y: 250, anchor: 'left-top' },
        { name: 'username', type: 'simple', x: 60, y: 300, anchor: 'left' },
        { name: 'email', type: 'simple', x: 60, y: 350, anchor: 'left-bottom' },
        { name: 'password_hash', type: 'simple', x: 200, y: 180, anchor: 'top' },
        { name: 'full_name', type: 'simple', x: 340, y: 250, anchor: 'right-top' },
        { name: 'profile_picture', type: 'simple', x: 340, y: 300, anchor: 'right' },
        { name: 'bio', type: 'simple', x: 340, y: 350, anchor: 'right-bottom' },
        { name: 'is_seller', type: 'simple', x: 200, y: 420, anchor: 'bottom' },
        { name: 'is_verified', type: 'simple', x: 120, y: 420, anchor: 'bottom-left' },
        { name: 'created_at', type: 'simple', x: 280, y: 420, anchor: 'bottom-right' }
      ]
    },
    { 
      id: 'categories', 
      name: 'CATEGORIES', 
      x: 200, 
      y: 850, // Moved down to avoid overlap
      type: 'strong',
      attributes: [
        { name: 'category_id', type: 'key', x: 60, y: 800, anchor: 'left-top' },
        { name: 'name', type: 'simple', x: 60, y: 850, anchor: 'left' },
        { name: 'slug', type: 'simple', x: 340, y: 800, anchor: 'right-top' },
        { name: 'parent_category_id', type: 'simple', x: 340, y: 850, anchor: 'right' }
      ]
    },
    { 
      id: 'gigs', 
      name: 'GIGS', 
      x: 800, // Moved right
      y: 300,
      type: 'strong',
      attributes: [
        { name: 'gig_id', type: 'key', x: 650, y: 200, anchor: 'left-top' },
        { name: 'title', type: 'simple', x: 650, y: 250, anchor: 'left' },
        { name: 'description', type: 'multivalued', x: 650, y: 300, anchor: 'left' },
        { name: 'image_url', type: 'simple', x: 650, y: 350, anchor: 'left-bottom' },
        { name: 'price', type: 'simple', x: 950, y: 200, anchor: 'right-top' },
        { name: 'delivery_days', type: 'simple', x: 950, y: 250, anchor: 'right' },
        { name: 'revisions', type: 'simple', x: 950, y: 300, anchor: 'right' },
        { name: 'status', type: 'simple', x: 950, y: 350, anchor: 'right-bottom' },
        { name: 'rating_average', type: 'derived', x: 800, y: 160, anchor: 'top' },
        { name: 'total_reviews', type: 'derived', x: 700, y: 420, anchor: 'bottom-left' },
        { name: 'created_at', type: 'simple', x: 900, y: 420, anchor: 'bottom-right' }
      ]
    },
    { 
      id: 'orders', 
      name: 'ORDERS', 
      x: 1400, // Moved right
      y: 300,
      type: 'strong',
      attributes: [
        { name: 'order_id', type: 'key', x: 1250, y: 200, anchor: 'left-top' },
        { name: 'price', type: 'simple', x: 1250, y: 250, anchor: 'left' },
        { name: 'status', type: 'simple', x: 1550, y: 200, anchor: 'right-top' },
        { name: 'delivery_date', type: 'simple', x: 1550, y: 250, anchor: 'right' },
        { name: 'created_at', type: 'simple', x: 1400, y: 160, anchor: 'top' }
      ]
    },
    { 
      id: 'deliverables', 
      name: 'DELIVERABLES', 
      x: 1800, // Moved right
      y: 150,
      type: 'weak',
      attributes: [
        { name: 'deliverable_id', type: 'partial-key', x: 1650, y: 80, anchor: 'left-top' },
        { name: 'file_url', type: 'simple', x: 1650, y: 130, anchor: 'left' },
        { name: 'file_name', type: 'simple', x: 1950, y: 80, anchor: 'right-top' },
        { name: 'message', type: 'simple', x: 1950, y: 130, anchor: 'right' },
        { name: 'delivered_at', type: 'simple', x: 1800, y: 230, anchor: 'bottom' }
      ]
    },
    { 
      id: 'messages', 
      name: 'MESSAGES', 
      x: 800, // Aligned with GIGS
      y: 850, // Aligned with Categories
      type: 'strong',
      attributes: [
        { name: 'message_id', type: 'key', x: 650, y: 780, anchor: 'left-top' },
        { name: 'message_text', type: 'multivalued', x: 650, y: 830, anchor: 'left' },
        { name: 'is_read', type: 'simple', x: 950, y: 780, anchor: 'right-top' },
        { name: 'sent_at', type: 'simple', x: 950, y: 830, anchor: 'right' }
      ]
    },
    { 
      id: 'reviews', 
      name: 'REVIEWS', 
      x: 1800, // Moved right
      y: 450,
      type: 'weak',
      attributes: [
        { name: 'review_id', type: 'partial-key', x: 1650, y: 380, anchor: 'left-top' },
        { name: 'rating', type: 'simple', x: 1650, y: 430, anchor: 'left' },
        { name: 'review_text', type: 'multivalued', x: 1950, y: 380, anchor: 'right-top' },
        { name: 'created_at', type: 'simple', x: 1950, y: 430, anchor: 'right' }
      ]
    },
    { 
      id: 'payments', 
      name: 'PAYMENTS', 
      x: 1400, // Aligned with Orders
      y: 600,
      type: 'weak',
      attributes: [
        { name: 'payment_id', type: 'partial-key', x: 1250, y: 530, anchor: 'left-top' },
        { name: 'amount', type: 'simple', x: 1250, y: 580, anchor: 'left' },
        { name: 'platform_fee', type: 'simple', x: 1550, y: 530, anchor: 'right-top' },
        { name: 'payment_status', type: 'simple', x: 1550, y: 580, anchor: 'right' },
        { name: 'transaction_id', type: 'simple', x: 1400, y: 680, anchor: 'bottom' }
      ]
    }
  ]);

  const [relationships, setRelationships] = useState([
    { 
      id: 'creates', 
      name: 'creates', 
      x: 500, // Adjusted
      y: 300,
      from: 'users',
      to: 'gigs',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'categorizes', 
      name: 'categorizes', 
      x: 500, 
      y: 575, // Adjusted
      from: 'categories',
      to: 'gigs',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'parent_of', 
      name: 'parent of', 
      x: 350, 
      y: 850,
      from: 'categories',
      to: 'categories',
      participation: { from: 'partial', to: 'partial' },
      cardinality: { from: '1', to: 'N' },
      recursive: true
    },
    { 
      id: 'generates', 
      name: 'generates', 
      x: 1100, // Adjusted
      y: 300,
      from: 'gigs',
      to: 'orders',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'places', 
      name: 'places', 
      x: 800, 
      y: 150,
      from: 'users',
      to: 'orders',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'receives', 
      name: 'receives', 
      x: 800, 
      y: 450,
      from: 'users',
      to: 'orders',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'has', 
      name: 'has', 
      x: 1600, // Adjusted
      y: 225,
      from: 'orders',
      to: 'deliverables',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' },
      identifying: true
    },
    { 
      id: 'discusses', 
      name: 'discusses via', 
      x: 1100, // Adjusted
      y: 575,
      from: 'orders',
      to: 'messages',
      participation: { from: 'partial', to: 'partial' },
      cardinality: { from: '1', to: 'N' }
    },
    { 
      id: 'reviewed_by', 
      name: 'reviewed by', 
      x: 1600, // Adjusted
      y: 375,
      from: 'orders',
      to: 'reviews',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: '1' },
      identifying: true
    },
    { 
      id: 'paid_via', 
      name: 'paid via', 
      x: 1400, 
      y: 450,
      from: 'orders',
      to: 'payments',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: '1' },
      identifying: true
    },
    { 
      id: 'sends', 
      name: 'sends', 
      x: 500, 
      y: 775, // Adjusted
      from: 'users',
      to: 'messages',
      participation: { from: 'partial', to: 'total' },
      cardinality: { from: '1', to: 'N' }
    }
  ]);

  // Dragging Logic
  const handleMouseDown = (e, id, type) => {
    e.stopPropagation(); // Prevent canvas dragging if we implement that later
    setDragging({ id, type, startX: e.screenX, startY: e.screenY });
    setSelectedItem({ id, type, data: type === 'entity' ? entities.find(e => e.id === id) : relationships.find(r => r.id === id) });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;

    const deltaX = e.movementX / zoom;
    const deltaY = e.movementY / zoom;

    if (dragging.type === 'entity') {
      setEntities(prev => prev.map(ent => {
        if (ent.id !== dragging.id) return ent;
        return {
          ...ent,
          x: ent.x + deltaX,
          y: ent.y + deltaY,
          attributes: ent.attributes.map(attr => ({
            ...attr,
            x: attr.x + deltaX,
            y: attr.y + deltaY
          }))
        };
      }));
    } else if (dragging.type === 'relationship') {
      setRelationships(prev => prev.map(rel => {
        if (rel.id !== dragging.id) return rel;
        return { ...rel, x: rel.x + deltaX, y: rel.y + deltaY };
      }));
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
  };

  // --- Sub-Components ---
  
  const EntityBox = ({ entity }) => {
    const isSelected = selectedItem?.id === entity.id && selectedItem?.type === 'entity';
    const isHovered = hoveredItem?.id === entity.id && hoveredItem?.type === 'entity';
    const isWeak = entity.type === 'weak';
    const isDragging = dragging?.id === entity.id;

    return (
      <g
        onMouseEnter={() => setHoveredItem({ id: entity.id, type: 'entity', data: entity })}
        onMouseLeave={() => setHoveredItem(null)}
        onMouseDown={(e) => handleMouseDown(e, entity.id, 'entity')}
        style={{ cursor: isDragging ? 'grabbing' : 'grab', transition: isDragging ? 'none' : 'all 0.1s ease' }}
      >
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.15)" />
          </filter>
        </defs>
        
        {/* Entity Box */}
        <rect
          x={entity.x - 100}
          y={entity.y - 40}
          width={200}
          height={80}
          rx={6}
          fill={isSelected ? '#3b82f6' : '#ffffff'}
          stroke={isSelected ? '#1d4ed8' : '#334155'}
          strokeWidth={isWeak ? 4 : 2}
          filter="url(#shadow)"
          className={!isDragging ? "transition-colors duration-300" : ""}
        />

        {/* Inner Box for Weak Entity */}
        {isWeak && (
          <rect
            x={entity.x - 92}
            y={entity.y - 32}
            width={184}
            height={64}
            rx={4}
            fill="none"
            stroke={isSelected ? '#1d4ed8' : '#334155'}
            strokeWidth={2}
          />
        )}

        <text
          x={entity.x}
          y={entity.y + 6}
          textAnchor="middle"
          fill={isSelected ? 'white' : '#1e293b'}
          fontSize="16"
          fontWeight="700"
          className="uppercase tracking-wide pointer-events-none"
        >
          {entity.name}
        </text>

        {isWeak && (
          <text
            x={entity.x}
            y={entity.y + 24}
            textAnchor="middle"
            fill={isSelected ? 'rgba(255,255,255,0.8)' : '#64748b'}
            fontSize="10"
            className="uppercase tracking-wider pointer-events-none"
          >
            Weak
          </text>
        )}
      </g>
    );
  };

  const AttributeOval = ({ attr, entityId }) => {
    const isKey = attr.type === 'key';
    const isPartialKey = attr.type === 'partial-key';
    const isDerived = attr.type === 'derived';
    const isMultivalued = attr.type === 'multivalued';
    const entity = entities.find(e => e.id === entityId);
    if (!entity) return null;
    
    const isEntitySelected = selectedItem?.id === entityId;

    return (
      <g className="transition-opacity duration-300" style={{ pointerEvents: 'none' }}>
        <line
          x1={attr.x}
          y1={attr.y}
          x2={entity.x}
          y2={entity.y}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        
        {isMultivalued && (
          <ellipse
            cx={attr.x}
            cy={attr.y}
            rx={74}
            ry={24}
            fill="white"
            stroke="#475569"
            strokeWidth={1}
          />
        )}
        
        <ellipse
          cx={attr.x}
          cy={attr.y}
          rx={68}
          ry={18}
          fill={isKey || isPartialKey ? '#fffbeb' : '#ffffff'}
          stroke={isDerived ? '#94a3b8' : isKey ? '#d97706' : '#64748b'}
          strokeWidth={isKey ? 2 : 1}
          strokeDasharray={isDerived ? '4,3' : '0'}
          className={`${isEntitySelected ? 'stroke-blue-500' : ''}`}
        />
        
        {isKey && (
          <line
            x1={attr.x - 30}
            y1={attr.y + 8}
            x2={attr.x + 30}
            y2={attr.y + 8}
            stroke="#d97706"
            strokeWidth={1.5}
          />
        )}
        
        {isPartialKey && (
          <line
            x1={attr.x - 30}
            y1={attr.y + 8}
            x2={attr.x + 30}
            y2={attr.y + 8}
            stroke="#d97706"
            strokeWidth={1.5}
            strokeDasharray="4,2"
          />
        )}
        
        <text
          x={attr.x}
          y={attr.y + 4}
          textAnchor="middle"
          fill={isKey || isPartialKey ? '#92400e' : '#334155'}
          fontSize="11"
          fontWeight={isKey ? "600" : "500"}
          className="pointer-events-none"
        >
          {attr.name}
        </text>
      </g>
    );
  };

  const RelationshipDiamond = ({ rel }) => {
    const isSelected = selectedItem?.id === rel.id && selectedItem?.type === 'relationship';
    const isIdentifying = rel.identifying;
    const isDragging = dragging?.id === rel.id;
    const diamondSize = 60;

    return (
      <g
        onMouseEnter={() => setHoveredItem({ id: rel.id, type: 'relationship', data: rel })}
        onMouseLeave={() => setHoveredItem(null)}
        onMouseDown={(e) => handleMouseDown(e, rel.id, 'relationship')}
        style={{ cursor: isDragging ? 'grabbing' : 'grab', transition: isDragging ? 'none' : 'all 0.1s ease' }}
      >
        {isIdentifying && (
          <path
            d={`M ${rel.x} ${rel.y - diamondSize - 6} 
                L ${rel.x + diamondSize + 6} ${rel.y} 
                L ${rel.x} ${rel.y + diamondSize + 6} 
                L ${rel.x - diamondSize - 6} ${rel.y} 
                Z`}
            fill="none"
            stroke="#7c3aed"
            strokeWidth={3}
          />
        )}
        
        <path
          d={`M ${rel.x} ${rel.y - diamondSize} 
              L ${rel.x + diamondSize} ${rel.y} 
              L ${rel.x} ${rel.y + diamondSize} 
              L ${rel.x - diamondSize} ${rel.y} 
              Z`}
          fill={isSelected ? '#8b5cf6' : '#ffffff'}
          stroke={isSelected ? '#6d28d9' : '#8b5cf6'}
          strokeWidth={2}
          filter="url(#shadow)"
          className={!isDragging ? "transition-colors duration-300" : ""}
        />
        
        <text
          x={rel.x}
          y={rel.y + 4}
          textAnchor="middle"
          fill={isSelected ? 'white' : '#5b21b6'}
          fontSize="12"
          fontWeight="bold"
          className="uppercase tracking-tight pointer-events-none"
        >
          {rel.name}
        </text>
      </g>
    );
  };

  const drawConnection = (rel) => {
    const fromEntity = entities.find(e => e.id === rel.from);
    const toEntity = entities.find(e => e.id === rel.to);
    
    if (!fromEntity || !toEntity) return null;

    let fromX = fromEntity.x + 100;
    let fromY = fromEntity.y;
    let toX = toEntity.x - 100;
    let toY = toEntity.y;

    // Dynamic anchors based on relative position instead of hardcoded rules
    // This allows the connections to update naturally as you drag things around
    const dx = toEntity.x - fromEntity.x;
    const dy = toEntity.y - fromEntity.y;
    
    // Simplistic automatic anchor point adjustment
    if (Math.abs(dx) > Math.abs(dy)) {
        // Horizontal relationship mainly
        if (dx > 0) { 
            // To is right of From
            fromX = fromEntity.x + 100; fromY = fromEntity.y;
            toX = toEntity.x - 100; toY = toEntity.y;
        } else {
            // To is left of From
            fromX = fromEntity.x - 100; fromY = fromEntity.y;
            toX = toEntity.x + 100; toY = toEntity.y;
        }
    } else {
        // Vertical relationship mainly
        if (dy > 0) {
            // To is below From
            fromX = fromEntity.x; fromY = fromEntity.y + 40;
            toX = toEntity.x; toY = toEntity.y - 40;
        } else {
            // To is above From
            fromX = fromEntity.x; fromY = fromEntity.y - 40;
            toX = toEntity.x; toY = toEntity.y + 40;
        }
    }
    
    // Override for recursive
    if (rel.recursive) {
        fromX = fromEntity.x + 100;
        fromY = fromEntity.y;
    }

    const strokeWidth = rel.participation?.to === 'total' ? 3 : 1.5;
    const strokeColor = '#475569';

    if (rel.recursive) {
      return (
        <path
          key={rel.id}
          d={`M ${fromX} ${fromY} 
              Q ${fromX + 120} ${fromY - 120}, ${rel.x} ${rel.y - 80}
              M ${rel.x} ${rel.y + 80}
              Q ${fromX + 120} ${fromY + 120}, ${fromX} ${fromY + 40}`}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
      );
    }

    const isDoubleLine = rel.participation?.to === 'total'; 

    return (
      <g key={rel.id}>
        <line
          x1={fromX}
          y1={fromY}
          x2={rel.x}
          y2={rel.y}
          stroke={strokeColor}
          strokeWidth={isDoubleLine ? 3 : 1.5}
        />
        <line
          x1={rel.x}
          y1={rel.y}
          x2={toX}
          y2={toY}
          stroke={strokeColor}
          strokeWidth={isDoubleLine ? 3 : 1.5}
        />
        
        {/* Modern Cardinality Badges */}
        <g transform={`translate(${rel.x - (rel.x - fromX)*0.6}, ${rel.y - (rel.y - fromY)*0.6})`}>
          <circle r="12" fill="#e2e8f0" />
          <text textAnchor="middle" dy="4" fontSize="10" fill="#0f172a" fontWeight="bold">
             {/* Simple logic to detect if we swapped sides, but kept simple for now */}
            {rel.cardinality.from}
          </text>
        </g>

        <g transform={`translate(${rel.x - (rel.x - toX)*0.6}, ${rel.y - (rel.y - toY)*0.6})`}>
          <circle r="12" fill="#e2e8f0" />
          <text textAnchor="middle" dy="4" fontSize="10" fill="#0f172a" fontWeight="bold">
            {rel.cardinality.to}
          </text>
        </g>
      </g>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* Navbar / Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-200">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Fiverr Marketplace Schema</h1>
            <p className="text-xs text-slate-500 font-medium">Professional ER Diagram • Chen's Notation</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setZoom(Math.max(0.4, zoom - 0.1))}
              className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-600"
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-xs font-mono font-bold w-12 text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.1))}
              className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-600"
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
            <div className="w-px h-6 bg-slate-300 mx-1"></div>
            <button
              onClick={() => setZoom(0.8)}
              className="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-600"
              title="Reset View"
            >
              <Maximize2 size={18} />
            </button>
          </div>
          
          <button
            onClick={() => setShowAllAttributes(!showAllAttributes)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              showAllAttributes 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showAllAttributes ? 'Attributes Visible' : 'Attributes Hidden'}
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden bg-slate-50 bg-grid-pattern">
        
        {/* Floating Info / Legend */}
        <div className="absolute top-6 left-6 z-20 pointer-events-none">
           <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-100 w-64 pointer-events-auto">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Info size={14} /> Legend
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-4 bg-white border-2 border-slate-700 rounded-sm"></div>
                <span className="text-xs font-medium text-slate-600">Strong Entity</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-4 border-2 border-slate-700 rounded-sm relative">
                    <div className="absolute inset-0 m-0.5 border border-slate-700"></div>
                </div>
                <span className="text-xs font-medium text-slate-600">Weak Entity</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-4 h-4 transform rotate-45 border-2 border-violet-600 bg-violet-50"></div>
                <span className="text-xs font-medium text-slate-600 ml-4">Relationship</span>
              </div>
            </div>
            <p className="mt-4 text-[10px] text-slate-400 border-t pt-2 text-center">
               💡 You can now drag entities and relationships to rearrange the diagram.
            </p>
          </div>
        </div>

        {/* Selected Item Detail Panel */}
        {selectedItem && (
          <div className="absolute top-6 right-6 z-20 w-80 bg-white/95 backdrop-blur shadow-2xl rounded-xl border border-slate-200 overflow-hidden animate-in slide-in-from-right-10 fade-in duration-300">
            <div className={`h-2 w-full ${selectedItem.type === 'entity' ? 'bg-blue-500' : 'bg-violet-500'}`}></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-slate-800">{selectedItem.data.name}</h2>
                <button onClick={() => setSelectedItem(null)} className="text-slate-400 hover:text-slate-600">×</button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase">Type</span>
                  <p className="font-semibold text-slate-700">
                     {selectedItem.type === 'entity' 
                      ? `${selectedItem.data.type === 'weak' ? 'Weak' : 'Strong'} Entity`
                      : `${selectedItem.data.identifying ? 'Identifying' : 'Regular'} Relationship`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Diagram SVG */}
        <div className="w-full h-full overflow-auto">
          <div 
            className="min-w-[2400px] min-h-[1600px] bg-transparent"
            style={{ 
              transform: `scale(${zoom})`, 
              transformOrigin: 'top left',
            }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp} // Stop dragging if mouse leaves text area
          >
            <svg width="2400" height="1600" className="block">
               <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                  </marker>
               </defs>

              {/* Draw Lines */}
              {relationships.map(rel => drawConnection(rel))}
              
              {/* Draw Attributes */}
              {showAllAttributes && entities.map(entity =>
                entity.attributes.map((attr, idx) => (
                  <AttributeOval 
                    key={`${entity.id}-${idx}`}
                    attr={attr}
                    entityId={entity.id}
                  />
                ))
              )}
              
              {/* Draw Relationships */}
              {relationships.map(rel => (
                <RelationshipDiamond key={rel.id} rel={rel} />
              ))}
              
              {/* Draw Entities */}
              {entities.map(entity => (
                <EntityBox key={entity.id} entity={entity} />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
