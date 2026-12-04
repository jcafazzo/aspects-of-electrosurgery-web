-- ===== member 5 [script] name='' spec=0001
on exitFrame
on keyDown
end
  
end

-- ===== member 18 [script] name='' spec=0001
on mousedown
  go to "end"
  abort
end

-- ===== member 19 [script] name='' spec=0001
on exitFrame
  go to "end"
end

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  if the mouseDown then go to "end"
end

-- ===== member 21 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "macAes1"
end

-- ===== member 27 [script] name='' spec=0003
on startmovie
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 255
  preLoadMember 1
  set the KeyDownScript="verify"
  
  
end


on verify
  if the key="!" then go to movie "ccn"
end

on stopmovie
  set the KeyDownScript=""
end

