from .week_15 import word_overlap
def test_exact(): assert word_overlap('DHCP assigns addresses','DHCP assigns addresses')==1
def test_partial(): assert word_overlap('DHCP assigns IP addresses','DHCP assigns addresses')==.75
def test_empty(): assert word_overlap('','')==1
